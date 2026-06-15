# Second Progress Report

**Student Name:** Paras Keshu Makwana  
**Project Title:** AI Image Detection System – Vehicle Inspection Platform  

## 3. System Analysis

### 3.4. SE Model / Method / Processes

The project follows an **Iterative and Modular Development Model**. This model is suitable because the backend is divided into independent AI and computer-vision services such as vehicle detection, interior/exterior classification, number plate OCR, odometer extraction, and image quality assessment. Each module can be developed, tested, and refined separately before final integration into the inspection pipeline.

The iterative approach used in this project is as follows:

- **Iteration 1:** Requirement analysis, problem definition, project scope, and study of vehicle inspection use cases.
- **Iteration 2:** Backend setup using FastAPI, API routing, image upload handling, and temporary file storage.
- **Iteration 3:** Vehicle detection using YOLOv8 and logic for identifying vehicle type such as car, bike, bus, and truck.
- **Iteration 4:** Interior/exterior classification and image-type identification for routing inspection logic.
- **Iteration 5:** Number plate localization and OCR pipeline using OpenCV and EasyOCR.
- **Iteration 6:** Odometer reading extraction from dashboard images with unit handling for km and miles.
- **Iteration 7:** Image quality analysis, response structuring, debugging, and overall integration testing.

This method improves reliability because each module is validated independently and then connected into one end-to-end inspection flow.

### 3.5. Gantt Chart

The following Gantt chart shows the planned timeline of the project activities:

| Task / Activity | Week 1-2 | Week 3-4 | Week 5-6 | Week 7-8 | Week 9-10 |
|---|---|---|---|---|---|
| Requirement Analysis and Feasibility | Done |  |  |  |  |
| System Design and Project Structure | Done | Done |  |  |  |
| FastAPI Backend Setup |  | Done |  |  |  |
| Vehicle Detection Module |  | Done | Done |  |  |
| Interior / Exterior Classification |  |  | Done |  |  |
| Number Plate OCR Module |  |  | Done | Done |  |
| Odometer Extraction Module |  |  |  | Done |  |
| Image Quality Assessment |  |  |  | Done |  |
| Testing, Integration and Debugging |  |  |  | Done | Done |
| Documentation and Review |  |  |  |  | Done |

### 3.6. PERT

PERT is used to estimate the expected completion time of different project activities.

| ID | Activity | Optimistic (to) | Most Likely (tm) | Pessimistic (tp) | Expected Time `te = (to + 4tm + tp) / 6` |
|---|---|---:|---:|---:|---:|
| A | Requirement Analysis and Feasibility | 2 days | 4 days | 6 days | 4.0 days |
| B | System Design and Architecture Planning | 3 days | 5 days | 7 days | 5.0 days |
| C | FastAPI API Setup and Routing | 2 days | 3 days | 5 days | 3.2 days |
| D | Vehicle Detection Module | 4 days | 6 days | 9 days | 6.2 days |
| E | Interior/Exterior and Image Type Module | 3 days | 5 days | 7 days | 5.0 days |
| F | Number Plate Detection and OCR | 4 days | 6 days | 10 days | 6.3 days |
| G | Odometer Extraction Module | 4 days | 6 days | 9 days | 6.2 days |
| H | Image Quality Analysis | 2 days | 3 days | 5 days | 3.2 days |
| I | Testing, Integration and Documentation | 3 days | 5 days | 8 days | 5.2 days |

**Critical Path:** A → B → C → D → E → F → G → H → I  
**Total Expected Duration:** approximately **44.3 days**

### 3.7. CPM

The Critical Path Method identifies the sequence of dependent tasks that directly affects total project completion time.

| ID | Activity | Predecessor | Duration (days) | ES | EF | On Critical Path? |
|---|---|---|---:|---:|---:|---|
| A | Requirement Analysis and Feasibility | - | 4 | 0 | 4 | YES |
| B | System Design and Architecture Planning | A | 5 | 4 | 9 | YES |
| C | FastAPI API Setup and Routing | B | 3 | 9 | 12 | YES |
| D | Vehicle Detection Module | C | 6 | 12 | 18 | YES |
| E | Interior/Exterior Classification | D | 5 | 18 | 23 | YES |
| F | Number Plate Detection and OCR | E | 6 | 23 | 29 | YES |
| G | Odometer Extraction Module | E | 6 | 23 | 29 | YES |
| H | Image Quality Assessment | F, G | 3 | 29 | 32 | YES |
| I | Testing, Integration and Documentation | H | 5 | 32 | 37 | YES |

**Minimum Project Duration:** approximately **37 working days**

### 3.8. Cost Estimation

The project mainly uses open-source software, which reduces development cost significantly.

| Resource / Tool | Category | License Type | Estimated Cost (INR) |
|---|---|---|---:|
| Python | Programming Language | Free | 0 |
| FastAPI | Backend Framework | Free | 0 |
| OpenCV | Computer Vision Library | Free | 0 |
| EasyOCR | OCR Engine | Free | 0 |
| YOLOv8 (Ultralytics) | Object Detection Framework | Free / Open-source | 0 |
| VS Code / IDE | Development Tool | Free | 0 |
| Postman | API Testing | Free | 0 |
| Laptop / PC | Development Hardware | One-time | 45,000 |
| Internet and Electricity | Infrastructure | Monthly | 2,000 |
| Optional GPU / Cloud Support | Processing Support | Variable | 8,000 |

**Total Estimated Project Cost:** approximately **55,000 INR**

Note: Since the project is developed with mostly open-source tools, the main expenses are hardware and infrastructure.

## 4. System Design

### 4.1. Basic Flow Diagram

```mermaid
flowchart TD
    A["User uploads vehicle image"] --> B["FastAPI API receives image"]
    B --> C["Image saved in temp storage"]
    C --> D["Vehicle detection using YOLOv8"]
    D --> E["Image type and interior/exterior classification"]
    E --> F{"Exterior image?"}
    F -->|Yes| G["Number plate localization and OCR"]
    F -->|No| H["Odometer extraction"]
    G --> I["Image quality assessment"]
    H --> I
    I --> J["Structured JSON response returned"]
```

The system begins with image upload through an API endpoint. The image is temporarily stored and passed through the inspection pipeline. Depending on the view type, the system performs either number plate extraction or odometer reading extraction, then evaluates image quality and returns the result in JSON format.

### 4.2. DFD

#### Level 0 DFD (Context Diagram)

```mermaid
flowchart LR
    U["User / Client Application"] -->|Upload vehicle image| S["Vehicle Inspection Platform"]
    S -->|Inspection result JSON| U
```

#### Level 1 DFD

```mermaid
flowchart TD
    U["User / Client App"] --> P1["1. Upload Image"]
    P1 --> D1["Temp Image Storage"]
    D1 --> P2["2. Vehicle Detection"]
    P2 --> P3["3. View Classification"]
    P3 --> P4["4. Plate OCR"]
    P3 --> P5["5. Odometer OCR"]
    P4 --> P6["6. Image Quality Check"]
    P5 --> P6
    P6 --> P7["7. Response Builder"]
    P7 --> U
```

The DFD shows that the uploaded image first enters the backend, then moves through AI-based processing modules before the final structured response is generated.

### 4.3. ERD

The current backend prototype is primarily **processing-oriented** and uses temporary file storage rather than a fully implemented relational database. However, the logical entities involved in the system can be represented as follows for design purposes:

```mermaid
erDiagram
    INSPECTION_REQUEST ||--o{ INSPECTION_RESULT : generates
    INSPECTION_REQUEST ||--o{ UPLOADED_IMAGE : contains
    INSPECTION_RESULT ||--o| NUMBER_PLATE_RESULT : includes
    INSPECTION_RESULT ||--o| ODOMETER_RESULT : includes
    INSPECTION_RESULT ||--|| IMAGE_QUALITY_RESULT : includes

    INSPECTION_REQUEST {
        string request_id
        datetime created_at
        string source
    }

    UPLOADED_IMAGE {
        string image_id
        string file_name
        string file_path
        string image_type
    }

    INSPECTION_RESULT {
        string result_id
        boolean vehicle_present
        string vehicle_type
        string image_view
        float confidence
    }

    NUMBER_PLATE_RESULT {
        string plate_text
        string region_format
        float plate_confidence
    }

    ODOMETER_RESULT {
        int value
        string unit
        int raw_value
        string raw_unit
    }

    IMAGE_QUALITY_RESULT {
        string quality_status
        float blur_score
    }
```

### 4.4. UML Diagrams

#### 4.4.1. Use Case Diagram

```mermaid
flowchart LR
    U["User / Client App"]
    A["Upload Vehicle Image"]
    B["Get Inspection Result"]
    C["Extract Number Plate"]
    D["Extract Odometer Reading"]
    E["Check Image Quality"]

    U --> A
    U --> B
    A --> C
    A --> D
    A --> E
```

#### 4.4.2. Class Diagram

```mermaid
classDiagram
    class APIRouter {
      +inspect_image(file)
    }

    class InspectorService {
      +process_image(path)
      +build_response()
    }

    class VehicleDetector {
      +detect_vehicle(image)
    }

    class ImageTypeClassifier {
      +classify_image_type(image)
    }

    class InteriorExteriorDetector {
      +detect_view(image)
    }

    class PlateDetector {
      +locate_plate(image)
    }

    class NumberPlateOCR {
      +extract_plate_text(image)
      +normalize_text(text)
    }

    class OdometerOCR {
      +extract_odometer(image)
    }

    class ImageQualityChecker {
      +check_blur(image)
    }

    APIRouter --> InspectorService
    InspectorService --> VehicleDetector
    InspectorService --> ImageTypeClassifier
    InspectorService --> InteriorExteriorDetector
    InspectorService --> PlateDetector
    InspectorService --> NumberPlateOCR
    InspectorService --> OdometerOCR
    InspectorService --> ImageQualityChecker
```

#### 4.4.3. Sequence Diagram

```mermaid
sequenceDiagram
    participant U as User
    participant API as FastAPI Route
    participant INS as Inspector Service
    participant VD as Vehicle Detector
    participant VC as View Classifier
    participant OCR as OCR Modules
    participant IQ as Image Quality Checker

    U->>API: Upload image
    API->>INS: Send image path
    INS->>VD: Detect vehicle and type
    VD-->>INS: Vehicle result
    INS->>VC: Detect image view
    VC-->>INS: Interior / Exterior
    alt Exterior
        INS->>OCR: Number plate OCR
        OCR-->>INS: Plate text
    else Interior
        INS->>OCR: Odometer OCR
        OCR-->>INS: Odometer value
    end
    INS->>IQ: Check image quality
    IQ-->>INS: Clear / Blurry
    INS-->>API: Final JSON result
    API-->>U: Response
```

### 4.5. Data Design

The project is designed as a backend processing system where most data is generated dynamically during runtime. Instead of relying on a large relational database in the current phase, the system uses structured service outputs, temporary file storage, and JSON responses. The data design focuses on:

- uploaded image metadata
- detected vehicle details
- number plate extraction result
- odometer extraction result
- image quality result
- final inspection response object

#### 4.5.1. File and Database Structure

**Current File Structure:**

```text
vehicle_inspection_backend/
├── app/
│   ├── main.py
│   ├── api/
│   │   └── routes.py
│   ├── services/
│   │   ├── inspector.py
│   │   ├── vehicle_detector.py
│   │   ├── number_plate.py
│   │   ├── odometer.py
│   │   ├── image_quality.py
│   │   ├── image_type.py
│   │   ├── interior_exterior.py
│   │   └── plate_detector.py
│   └── utils/
│       └── image_utils.py
├── temp/
├── requirements.txt
└── README.md
```

**Module Description:**

- `main.py` initializes the FastAPI application.
- `routes.py` defines the image inspection API endpoint.
- `inspector.py` acts as the central orchestration pipeline.
- `vehicle_detector.py` detects vehicle presence and type.
- `image_type.py` identifies whether the uploaded image belongs to vehicle, dashboard, plate, or unknown category.
- `interior_exterior.py` decides whether the image is interior or exterior.
- `plate_detector.py` localizes the probable number plate region.
- `number_plate.py` performs OCR and regex-based validation.
- `odometer.py` extracts odometer readings with unit handling.
- `image_quality.py` evaluates blur and clarity.
- `image_utils.py` provides helper utilities for image loading and preprocessing.
- `temp/` stores uploaded files temporarily during request processing.

**Database Structure:**

At the current implementation stage, the project does **not use a permanent relational database**. The backend processes images in real time and returns structured JSON responses. Temporary file storage is sufficient for the prototype stage.

If database support is added in a future version, the following logical tables can be used:

| Table Name | Purpose |
|---|---|
| `inspection_requests` | Stores request metadata and timestamps |
| `uploaded_images` | Stores uploaded file references and image metadata |
| `inspection_results` | Stores final inspection results |
| `plate_results` | Stores extracted number plate text |
| `odometer_results` | Stores extracted odometer values |
| `quality_results` | Stores image quality status and blur metrics |

This structure supports future scalability while keeping the present system lightweight and suitable for academic demonstration.
