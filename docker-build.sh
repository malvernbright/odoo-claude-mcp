#!/bin/bash

# Build the Docker image
echo "🐳 Building MCP Odoo Server Docker image..."
docker build -t mcp-odoo-server:latest .

if [ $? -eq 0 ]; then
    echo "✅ Docker image built successfully!"
    echo ""
    echo "To run the container:"
    echo "  docker-compose up -d"
    echo ""
    echo "Or run directly:"
    echo "  docker run --env-file .env -it mcp-odoo-server:latest"
else
    echo "❌ Build failed!"
    exit 1
fi
