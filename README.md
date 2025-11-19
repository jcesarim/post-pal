# PostPal - Sistema de Gestión de Publicaciones

PostPal es una aplicación Angular moderna para la gestión de publicaciones. La aplicación consume la API pública de JSONPlaceholder para realizar operaciones CRUD (Create, Read, Update, Delete) sobre publicaciones.

## Descripción

PostPal permite gestionar publicaciones de manera eficiente, ofreciendo una interfaz intuitiva para:

- Visualizar una lista de publicaciones (máximo 10 visibles)
- Ver el detalle completo de cada publicación
- Crear nuevas publicaciones
- Editar publicaciones existentes
- Eliminar publicaciones con confirmación previa

## Características

### Funcionalidades Principales

- **Listado de Publicaciones**: Visualización en tarjetas de hasta 10 publicaciones
- **Detalle de Publicación**: Modal con información completa
- **Crear Publicación**: Formulario reactivo con validaciones
- **Editar Publicación**: Edición con precarga de datos
- **Eliminar Publicación**: Eliminación con confirmación y mensajes de éxito

### Características Técnicas

- **Tipado Estricto TypeScript**: Uso completo de interfaces y tipos
- **Reactive Forms**: Formularios reactivos con validaciones personalizadas
- **HttpInterceptors**: Manejo global de loading y errores
- **Lazy Loading**: Carga diferida de módulos para optimizar rendimiento
- **Loading Spinner**: Indicador visual durante peticiones HTTP
- **Sistema de Notificaciones Toast**: Mensajes de éxito/error/info/warning
- **Diseño Responsive**: Adaptable a diferentes tamaños de pantalla

## Tecnologías Utilizadas

- **Angular** 20.3.0
- **TypeScript** 5.9.2
- **RxJS** 7.8.0
- **Angular Forms** (Reactive Forms)
- **Angular Router** (con Lazy Loading)
- **SCSS** para estilos

## Instalación

1. Clonar el repositorio:

```bash
git clone <url-del-repositorio>
cd post-pal
```

2. Instalar dependencias:

```bash
npm install
```

## Ejecución

### Servidor de Desarrollo

Para iniciar el servidor de desarrollo:

```bash
npm start
# o
ng serve
```

La aplicación estará disponible en `http://localhost:4200/`

### Compilación para Producción

```bash
npm run build
# o
ng build --configuration production
```

Los archivos compilados se guardarán en el directorio `dist/`.

### Endpoints Utilizados

- `GET /posts` - Obtener todas las publicaciones
- `GET /posts/:id` - Obtener una publicación por ID
- `POST /posts` - Crear una nueva publicación
- `PUT /posts/:id` - Actualizar una publicación
- `DELETE /posts/:id` - Eliminar una publicación

**Nota**: La API de JSONPlaceholder es de prueba y no realiza cambios reales en el servidor. Los cambios se simulan localmente.

## Funcionalidades Detalladas

### Listado de Publicaciones

- Muestra hasta 10 publicaciones en formato de tarjetas
- Cada tarjeta muestra: título, ID de usuario y contenido (truncado)
- Acciones disponibles: Ver, Editar, Eliminar

### Crear/Editar Publicación

- Formulario con validaciones:
  - **Usuario ID**: Requerido, mínimo 1
  - **Título**: Requerido, mínimo 3 caracteres
  - **Contenido**: Requerido
- Mensajes de error personalizados
- Precarga de datos en modo edición

### Detalle de Publicación

- Modal con información completa:
  - ID de la publicación
  - ID del usuario
  - Título completo
  - Contenido completo

### Eliminar Publicación

- Confirmación previa mediante modal
- Mensaje de éxito simulado (la API no elimina realmente)
- Actualización del listado local

## Validaciones

### Formulario de Publicación

- **Usuario ID**: Campo numérico obligatorio, valor mínimo 1
- **Título**: Campo de texto obligatorio, longitud mínima de 3 caracteres
- **Contenido**: Campo de texto obligatorio

Los mensajes de error se muestran dinámicamente cuando los campos son tocados y son inválidos.

## Configuración

### HttpInterceptors

La aplicación incluye dos interceptores HTTP:

1. **LoadingInterceptor**: Activa automáticamente el spinner durante las peticiones HTTP
2. **ErrorInterceptor**: Maneja errores HTTP y muestra notificaciones toast apropiadas

### Rutas

- `/` - Redirige a `/posts`
- `/posts` - Lista de publicaciones
- `/posts/create` - Crear nueva publicación
- `/posts/edit/:id` - Editar publicación existente

Todas las rutas de posts utilizan lazy loading para optimizar el rendimiento.

## Testing

```bash
# Ejecutar tests unitarios
npm test
# o
ng test

# Ejecutar tests e2e (si están configurados)
ng e2e
```

## Buenas Prácticas Implementadas

1. **Tipado Estricto**: Todas las funciones, propiedades y observables están tipados
2. **Interfaces TypeScript**: Modelos bien definidos para Post, CreatePostDto, UpdatePostDto
3. **Servicios Separados**: Lógica de negocio separada en servicios reutilizables
4. **Componentes Standalone**: Uso de componentes standalone de Angular
5. **Manejo de Errores**: Interceptors para manejo centralizado de errores
6. **Responsive Design**: Diseño adaptable a diferentes dispositivos
7. **Lazy Loading**: Optimización de carga inicial

## Consideraciones

- La API JSONPlaceholder es pública y de prueba
- Los cambios (POST, PUT, DELETE) no se persisten en el servidor
- El ID generado en POST es simulado (101, 102, etc.)

## 👤 Autor

Desarrollado como parte de una prueba técnica de Angular por Julio Iglesias.
