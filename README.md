# 📝 Notes App — Full Stack CRUD

Aplicación web para la gestión de notas, desarrollada con una arquitectura desacoplada y un enfoque prioritario en la seguridad y la experiencia de usuario.

---

## 🚀 Tecnologías Principales

### Backend
| Componente | Tecnología |
|---|---|
| Framework | .NET 9.0 (C# 13) |
| Base de Datos | MySQL con Entity Framework Core (Code First) |
| Seguridad | JWT con autenticación basada en Cookies HttpOnly |
| Documentación | Swagger UI (OpenAPI 3.0) |

### Frontend
| Componente | Tecnología |
|---|---|
| Framework | Angular 21 (Standalone) |
| Diseño | CSS3 (Grid/Flexbox) |

---

## 🛡️ Características de Seguridad


1. **Cookies HttpOnly** — El JWT se almacena en una cookie inaccesible desde JavaScript, mitigando el robo de sesiones.
2. **CORS** — Configuración específica para permitir credenciales únicamente desde el origen del frontend.
3. **Bcrypt Password Hashing** — Almacenamiento seguro de credenciales en base de datos.
4. **Validación Dual** — Restricciones de contenido tanto en el cliente (Angular) como en el servidor (.NET).

---

## 🛠️ Instalación y Configuración

### 1. Backend (.NET 9)

1. Dirígete a la carpeta `NotesAPI`.

2. Configura tu cadena de conexión en `appsettings.json`:
    ```json
    "ConnectionStrings": {
      "DefaultConnection": "Server=localhost;Database=notes_db;User=tu_usuario;Password=tu_clave;"
    }
    ```

3. Ejecuta el proyecto (la base de datos se creará automáticamente gracias a `Database.EnsureCreated()`):
    ```bash
    dotnet run
    ```

### 2. Frontend (Angular 21)

1. Dirígete a la carpeta `NotesApp`.

2. Instala las dependencias:
    ```bash
    npm install
    ```

3. Inicia la aplicación:
    ```bash
    ng serve
    ```

La app estará disponible en `http://localhost:4200`.

---

## 📂 Estructura del Proyecto
 
```
📦 notes-app-fullstack
├── 📁 NotesAPI/                        # Backend (.NET 9)
│   ├── 📁 Controllers/                 # Endpoints de la API (Auth, Notes)
│   ├── 📁 Data/                        # Contexto de la base de datos (AppDbContext)
│   ├── 📁 DTO/                         # Objetos de Transferencia de Datos (Request, Response)
│   ├── 📁 Interfaces/                  # Contratos para el patrón Repository
│   ├── 📁 Models/                      # Entidades de la base de datos mapeadas con EF Core
│   └── 📁 Repositories/                # Implementación de la lógica de persistencia
│
└── 📁 NotesApp/                        # Frontend (Angular 21)
    └── 📁 src/
        ├── 📁 app/
        │   ├── 📁 components/          # Componentes modulares y reutilizables (auth, board, notification)
        │   ├── 📁 interceptors/        # Gestión global de withCredentials para el manejo de Cookies
        │   ├── 📁 models/              # Interfaces TypeScript que definen la estructura de datos
        │   └── 📁 services/            # Capa de servicios para comunicación HTTP reactiva (api, notification)
        ├── 📄 styles.css               # Estilos globales de la aplicación
        └── 📄 main.ts                  # Punto de entrada de la aplicación Angular Standalone
```