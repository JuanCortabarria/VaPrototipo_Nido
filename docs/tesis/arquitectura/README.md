# Arquitectura

Borrador para la revisión de arquitectura (con Gastón Mousqués; fecha a definir [PP-11]). **No es definitivo:** evoluciona con las versiones, como el resto del producto. Las vistas siguen el modelo C4 (Simon Brown): contexto, contenedores y despliegue. Los diagramas son código (Mermaid) y se versionan con el producto.

## Impulsores de la arquitectura

1. **Datos de salud de varias personas con permisos distintos** dentro de la misma familia (escenarios QS1, QS2 y QS10 del [plan de calidad](../04-plan-de-calidad.md#escenarios-de-calidad)).
2. **Un asistente con RAG** que entiende mensajes, audios y fotos, cita la fuente y nunca opina (QS3, QS4, QS5).
3. **Dos canales sobre la misma información:** la app y WhatsApp para avisos (QS9).
4. **Equipo de tres personas, unas 15 horas por semana cada una:** la operación tiene que ser simple.
5. **Ley 18.331:** región de los datos, consentimiento y auditoría.

## Vista de contexto

```mermaid
flowchart TB
    ORG["Organizadora<br/>(Sofía)"]
    CUI["Cuidadora<br/>(Rosa)"]
    MAY["Adulto mayor<br/>(Antonio)"]
    FAM["Otros integrantes<br/>(Lucía, Fernando)"]
    NIDO["Nido<br/>Organiza la salud de la familia"]
    WA["WhatsApp Business<br/>(avisos)"]
    LLM["Proveedor de modelo de lenguaje"]
    PUSH["Servicio de notificaciones<br/>(APNs / FCM)"]
    ORG -->|carga, organiza, asigna| NIDO
    CUI -->|registra tomas y cuidados| NIDO
    MAY -->|ve, marca, pide ayuda| NIDO
    FAM -->|ve lo compartido| NIDO
    NIDO -->|avisos y confirmaciones| WA
    NIDO -->|extracción y respuestas con contexto filtrado| LLM
    NIDO -->|avisos en el celular| PUSH
```

## Vista de contenedores (propuesta)

```mermaid
flowchart TB
    subgraph Clientes
        APP["App móvil y web"]
        WAH["Webhook de WhatsApp"]
    end
    subgraph Nido
        API["API del núcleo<br/>autorización en cada solicitud<br/>calendario, tareas, medicación, permisos"]
        AVI["Avisos y recordatorios<br/>(trabajos programados)"]
        ASI["Servicio del asistente<br/>orquestador, guardas clínicas, extracción"]
        DB[("Base de datos relacional")]
        OBJ[("Almacenamiento de documentos<br/>cifrado")]
        IDX[("Índice vectorial<br/>separado por familia")]
        AUD[("Auditoría<br/>solo agregar")]
    end
    APP --> API
    WAH --> API
    API --> DB
    API --> OBJ
    API --> AUD
    API --> ASI
    API --> AVI
    AVI --> WAH
    ASI -->|filtro de permisos de la API| IDX
    ASI --> LLM["Modelo de lenguaje"]
```

La regla central: **el asistente nunca decide permisos**. Recibe de la API la identidad y el filtro, y solo puede recuperar lo que ese filtro permite ([ADR-0003](adr/0003-autorizacion-antes-de-recuperar-en-el-rag.md)).

## Vista de despliegue (a definir)

Depende de la nube y la región elegidas con la matriz de [ADR-0005](adr/0005-criterios-para-elegir-tecnologias.md) [PP-19]. Ambientes: local, preview por PR, staging y producción ([gestión de la configuración](../07-gestion-del-proyecto.md#gestión-de-la-configuración)).

## Decisiones (ADR)

| ADR | Decisión | Estado |
| --- | --- | --- |
| [0000](adr/0000-plantilla.md) | Plantilla | — |
| [0001](adr/0001-registrar-decisiones-en-adr.md) | Registrar las decisiones de arquitectura en ADR | Aceptada |
| [0002](adr/0002-asistente-en-la-app-y-whatsapp-para-avisos.md) | Asistente en la app; WhatsApp solo para avisos | Aceptada (ratificada por el equipo el 07/12) |
| [0003](adr/0003-autorizacion-antes-de-recuperar-en-el-rag.md) | Autorización antes de recuperar en el RAG | Propuesta |
| [0004](adr/0004-la-ia-propone-y-una-persona-confirma.md) | La IA propone y una persona confirma | Aceptada |
| [0005](adr/0005-criterios-para-elegir-tecnologias.md) | Criterios y matriz para elegir tecnologías | Propuesta |
| [0006](adr/0006-monolito-modular-y-asistente-aparte.md) | Monolito modular, con el asistente como servicio aparte | Propuesta |

## Trazabilidad requisito → componente → prueba

| Requerimiento | Componente | Prueba |
| --- | --- | --- |
| RF-PER-02, RF-PER-07, RNF-PRI-01, RNF-PRI-03 | API del núcleo (permisos), índice vectorial | QS1, QS2, SEC-03, SEC-04, SEC-10 |
| RF-ASI-01, RF-ASI-03, RNF-CLI-02 | Servicio del asistente | QS4, SEC-06, SEC-07, SEC-14 |
| RF-DOC-04, RNF-CLI-03, RNF-CLI-04 | Servicio del asistente (extracción) + API | QS5, SEC-05, SEC-08 |
| RF-AVI-01 a 05 | Avisos y recordatorios, webhook de WhatsApp | QS9 |
| RNF-TRA-01, RNF-TRA-02 | Auditoría | QS10 |
| RF-HOY-01 | App + API | QS8 |
