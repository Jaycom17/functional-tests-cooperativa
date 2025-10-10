# Pruebas Funcionales - Sistema Cooperativa

## 📋 Descripción del Proyecto

Este repositorio contiene la suite de pruebas funcionales automatizadas end-to-end para el sistema web de gestión de la Universidad Cooperativa de Colombia sede Popayán. El proyecto utiliza **Playwright** como framework de testing para garantizar la calidad y el correcto funcionamiento de las funcionalidades críticas del sistema.

## 🎯 Objetivo

Validar automáticamente los flujos de trabajo principales del sistema, incluyendo autenticación, gestión de usuarios y operaciones de estudiantes, asegurando que cada componente funcione correctamente en los navegadores Chrome, Firefox y Microsoft Edge.

## 🏗️ Arquitectura del Proyecto

El proyecto está estructurado como una suite de pruebas independiente que se ejecuta contra la aplicación web desplegada en `https://pruebasjaycom.shop`. Las pruebas están organizadas por roles de usuario y utilizan el patrón de pruebas E2E (End-to-End) para simular interacciones reales de usuarios.

### Estructura de Directorios

```
test/
├── .github/
│   └── workflows/
│       └── playwright.yml          # Pipeline de CI/CD en GitHub Actions
├── tests/
│   ├── Admin.test.ts              # Suite de pruebas del administrador
│   └── Student.test.ts            # Suite de pruebas del estudiante
├── .env.example                   # Plantilla de variables de entorno
├── .gitignore                     # Archivos ignorados por Git
├── package.json                   # Dependencias del proyecto
├── playwright.config.ts           # Configuración de Playwright
└── README.md                      # Este archivo
```

## 🧪 Casos de Prueba Implementados

### Módulo de Administrador (`Admin.test.ts`)

1. **Inicio de sesión correcto**: 
   - Verifica la autenticación exitosa del administrador
   - Valida la redirección al panel administrativo (`/admin`)
   - Comprueba la accesibilidad de las funcionalidades administrativas

2. **Manejo de credenciales incorrectas**: 
   - Valida que el sistema muestre mensajes de error apropiados
   - Verifica que no se permita el acceso con credenciales inválidas
   - Asegura que el usuario permanezca en la página de login

3. **Creación de docente con datos válidos**: 
   - Prueba el flujo completo de creación de un nuevo profesor
   - Valida la persistencia de datos en el sistema
   - Verifica la redirección y visualización del nuevo docente

4. **Validación de duplicados**: 
   - Verifica que el sistema detecte correos electrónicos duplicados
   - Valida mensajes de error descriptivos
   - Asegura la integridad de datos únicos

### Módulo de Estudiante (`Student.test.ts`)

1. **Ingreso de estudiante nuevo a sala**: 
   - Valida el proceso de registro con código de sala
   - Verifica la creación de sesión con cédula nueva
   - Comprueba el acceso al panel del estudiante

2. **Retoma de sesión existente**: 
   - Verifica que estudiantes registrados puedan recuperar su sesión
   - Valida la persistencia de datos entre sesiones
   - Asegura la continuidad del flujo de trabajo

## 🛠️ Stack Tecnológico

| Componente | Tecnología | Versión |
|------------|-----------|---------|
| Framework de Testing | Playwright | 1.55.1 |
| Lenguaje | TypeScript | Latest |
| Runtime | Node.js | LTS |
| Navegadores | Chromium, Firefox, Edge | Latest |
| CI/CD | GitHub Actions | - |
| Gestión de Paquetes | npm | - |

## ⚙️ Configuración de Playwright

El proyecto está configurado para ejecutarse en tres navegadores diferentes:

- **Chromium**: Motor de Google Chrome
- **Firefox**: Navegador Mozilla Firefox
- **Microsoft Edge**: Basado en Chromium

### Características Configuradas

- ✅ Ejecución paralela de tests
- ✅ Reintentos automáticos en CI (2 reintentos)
- ✅ Generación de reportes HTML
- ✅ Captura de traces en fallos
- ✅ Worker único en CI para estabilidad

## 🔐 Gestión de Variables de Entorno

### Variables Requeridas

El proyecto requiere las siguientes variables de entorno para funcionar:

| Variable | Descripción | Uso |
|----------|-------------|-----|
| `ADMIN_EMAIL` | Email del administrador de prueba | Autenticación en tests de admin |
| `ADMIN_PASSWORD` | Contraseña del administrador | Autenticación en tests de admin |
| `STUDENT_ROOM_CODE` | Código de sala para pruebas | Tests de ingreso a sala |
| `STUDENT_CEDULA` | Cédula para pruebas de sesión | Tests de retoma de sesión |
| `BASE_URL` | URL del entorno de pruebas | Base para todas las navegaciones |

### Configuración Local

Para ejecutar las pruebas localmente:

```bash
# 1. Clonar el repositorio
git clone https://github.com/Jaycom17/functional-tests-cooperativa.git
cd functional-tests-cooperativa

# 2. Copiar plantilla de variables de entorno
cp .env.example .env

# 3. Editar .env con valores reales (usar tu editor favorito)

# 4. Instalar dependencias
npm install

# 5. Instalar navegadores de Playwright
npx playwright install --with-deps

# 6. Ejecutar pruebas
npx playwright test
```

### Configuración en GitHub Actions

Las variables sensibles se gestionan mediante **GitHub Secrets**. Configúralos en:

`Settings` → `Secrets and variables` → `Actions` → `New repository secret`

El workflow inyecta automáticamente estos secretos como variables de entorno durante la ejecución.

## � Integración Continua

El proyecto utiliza **GitHub Actions** para ejecutar las pruebas automáticamente en cada push o pull request.

### Triggers del Workflow

- ✅ Push a las ramas `main` o `master`
- ✅ Pull requests hacia `main` o `master`

### Proceso de Ejecución

1. **Checkout del código** - Clona el repositorio
2. **Setup de Node.js** - Configura la versión LTS de Node
3. **Instalación de dependencias** - Ejecuta `npm ci`
4. **Instalación de navegadores** - Instala Chromium, Firefox y Edge
5. **Ejecución de pruebas** - Corre todos los tests con variables de entorno inyectadas
6. **Generación de reportes** - Sube reportes HTML como artefactos (retención: 30 días)

### Visualización de Resultados

Los reportes pueden descargarse desde la pestaña **Actions** del repositorio en GitHub, permitiendo análisis detallado de cada ejecución.

## 📊 Comandos Disponibles

```bash
# Ejecutar todas las pruebas
npx playwright test

# Ejecutar pruebas específicas por archivo
npx playwright test Admin.test.ts
npx playwright test Student.test.ts

# Ejecutar con interfaz gráfica interactiva
npx playwright test --ui

# Ejecutar en modo debug (paso a paso)
npx playwright test --debug

# Ver reporte de la última ejecución
npx playwright show-report

# Ejecutar en un navegador específico
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project="Microsoft Edge"

# Ejecutar un test específico por nombre
npx playwright test -g "Inicio de sesión correcto"
```

## 🔒 Seguridad

### Buenas Prácticas Implementadas

- ✅ Credenciales almacenadas en variables de entorno
- ✅ Archivo `.env` excluido del control de versiones (`.gitignore`)
- ✅ Uso de GitHub Secrets para CI/CD
- ✅ Plantilla `.env.example` sin datos sensibles
- ✅ Documentación de seguridad para el equipo

### Advertencias Importantes

- ⚠️ **NUNCA** commitear el archivo `.env` al repositorio
- ⚠️ **NUNCA** incluir credenciales reales en el código fuente
- ⚠️ Rotar credenciales de prueba periódicamente
- ⚠️ Limitar acceso a los secretos de GitHub a personal autorizado
- ⚠️ Revisar el `.gitignore` antes de cada commit

## 📈 Estado y Mantenimiento

### Métricas Actuales

- ✅ **6 casos de prueba** implementados y funcionando
- ✅ **3 navegadores** soportados (Chrome, Firefox, Edge)
- ✅ **2 módulos** de prueba (Administrador, Estudiante)
- ✅ **CI/CD** completamente funcional
- ✅ **100%** de flujos críticos cubiertos

### Mejoras Futuras Potenciales

- 📝 Aumentar cobertura con más casos de prueba
- ⚡ Implementar pruebas de rendimiento y carga
- ♿ Agregar pruebas de accesibilidad (a11y)
- 📸 Implementar pruebas de regresión visual
- 📊 Añadir métricas de cobertura de código
- 🔄 Pruebas de integración con APIs backend

## 🤝 Contribución

Para contribuir al proyecto de pruebas:

1. **Seguir la estructura** existente de archivos y nomenclatura
2. **Documentar cada test** con comentarios descriptivos en JSDoc
3. **Independencia de pruebas** - cada test debe ser independiente y reproducible
4. **Verificación local** - asegurar que las pruebas pasen antes de hacer push
5. **Mantener variables** - actualizar `.env.example` si se agregan nuevas variables
6. **Commits descriptivos** - usar mensajes claros sobre qué se prueba

## 📚 Recursos y Referencias

- [Documentación oficial de Playwright](https://playwright.dev/)
- [Best Practices de Playwright](https://playwright.dev/docs/best-practices)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Manejo de secretos en GitHub](https://docs.github.com/en/actions/security-guides/using-secrets-in-github-actions)

## 📝 Licencia

Este proyecto es parte del trabajo de grado de la Universidad Cooperativa de Colombia, sede Popayán.

---

**Última actualización**: Octubre 2025  
**Mantenido por**: [@Jaycom17](https://github.com/Jaycom17)  
**Repositorio**: [functional-tests-cooperativa](https://github.com/Jaycom17/functional-tests-cooperativa)
