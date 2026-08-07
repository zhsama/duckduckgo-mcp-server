

# Servidor MCP de duckduckgo-search

Inglés | [中文](README_zh.md)

Un servidor del Protocolo de Contexto de Modelo para la búsqueda de DuckDuckGo

Este es un servidor MCP basado en TypeScript que proporciona funcionalidad de búsqueda de DuckDuckGo. Demuestra conceptos fundamentales de MCP a través de:

- Integración con la búsqueda de DuckDuckGo
- Interfaz de herramienta de búsqueda fácil de usar
- Soporte para limitación de velocidad y manejo de errores

<a href="https://glama.ai/mcp/servers/34fhy9xb9w">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/34fhy9xb9w/badge" alt="DuckDuckGo Server MCP server" />
</a>

## Características

### Herramienta de búsqueda

- `duckduckgo_search` - Realizar búsquedas web utilizando la API de DuckDuckGo
  - Parámetro requerido: `query` (consulta de búsqueda, máximo 400 caracteres)
  - Parámetro opcional: `count` (número de resultados, 1-20, predeterminado 10)
  - Parámetro opcional: `safeSearch` (nivel de seguridad: estricto/moderado/desactivado, predeterminado moderado)
  - Devuelve los resultados de búsqueda en formato Markdown

### Límites de velocidad

- Máximo 1 solicitud por segundo
- Máximo 15000 solicitudes por mes

## Desarrollo

### Requisitos previos

- Node.js >= 18
- pnpm >= 8.0.0

### Instalación

```bash
# Install pnpm if not already installed
npm install -g pnpm

# Install project dependencies
pnpm install
```

### Compilar y ejecutar

Compila el servidor:

```bash
pnpm run build
```

Para desarrollo con reconstrucción automática:

```bash
pnpm run watch
```

## Configuración en Claude Desktop

Para usarlo con Claude Desktop, agrega la configuración del servidor:

En MacOS: `~/Library/Application Support/Claude/claude_desktop_config.json`
En Windows: `%APPDATA%/Claude/claude_desktop_config.json`

```json
# online
{
  "mcpServers": {
    "duckduckgo-search": {
        "command": "npx",
        "args": [
          "-y",
          "duckduckgo-mcp-server"
        ]
    }
  }
}

# local
{
  "mcpServers": {
    "duckduckgo-search": {
      "command": "node",
      "args": [
        "/path/to/duckduckgo-search/build/index.js"
      ]
    }
  }
}
```
![image](https://github.com/user-attachments/assets/6906e280-9dbb-4bb5-a537-d9e45e666084)
![image](https://github.com/user-attachments/assets/867a70ae-082f-45ab-a623-869bfd6c31eb)

### Depuración

Dado que los servidores MCP se comunican a través de stdio, la depuración puede ser un desafío. Recomendamos usar el [Inspector de MCP](https://github.com/modelcontextprotocol/inspector), disponible como un script del paquete:

```bash
pnpm run inspector
```

El Inspector proporcionará una URL para acceder a las herramientas de depuración en tu navegador.
