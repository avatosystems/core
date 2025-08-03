# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is the Avato® hybrid integration platform codebase - a robust technology foundation for integrating complex systems and data in regulated environments. The platform runs in Docker containers with MariaDB as the database and uses Apache Ant for build automation.

## Architecture

### Core Components
- **Integration Platform**: Enterprise service bus (ESB) for message routing, transformation, and orchestration
- **Component System**: Modular components for database operations, file I/O, message routing, logging, authentication, and transformations
- **Package System**: Deployable packages containing interfaces, sequences, and platform configurations
- **Web UI**: JSP-based interface at `/ui/` and `/ui-public/` for platform management and monitoring

### Key Directories
- `/core/app/`: Main application files including JSPs, XSL transforms, XQuery scripts
- `/core/conf/`: Configuration files and build scripts
- `/packages/`: Custom packages for deployment
- `/properties/`: Environment-specific configuration
- `/staging/`: Temporary build artifacts
- `/cache/`: Build cache

## Common Development Commands

### Container Management
```bash
# Start the containers
docker-compose up -d

# Stop containers
docker-compose down

# View container logs
docker logs avato
docker logs avato_db

# Access container shell
docker exec -it avato bash
```

### Avato Platform Commands (run from host)
```bash
# Update Avato to latest version
docker exec avato ant update

# Deploy changes without restart (requires deploy-unzipped=true)
docker exec avato ant hot-deploy

# Build and deploy
docker exec avato ant build
docker exec avato ant deploy

# Package for remote deployment
docker exec avato ant pac

# View all available commands
docker exec avato ant help
```

### Development Workflow
1. Make changes to files in `/packages/`, `/properties/`, or `/core/`
2. For quick updates: `docker exec avato ant hot-deploy`
3. For full rebuild: `docker exec avato ant build && docker exec avato ant deploy`
4. Access UI at https://localhost:8443/avato (admin/password)

## Configuration

### Properties Configuration
- Main configuration: `/properties/local/properties.xml`
- Package list: `/properties/local/packages.txt`
- Platform error redirects: `/properties/local/platform.error-redirects.properties.xml`

### Docker Configuration
- Docker Compose: `/docker-compose.yml`
- Environment variables for credentials: `AVATO_UPDATE_CORE_USERNAME` and `AVATO_UPDATE_CORE_PASSWORD`
- Database configuration matches between app and database containers

## Component Types

The platform uses XML-based components for integration:
- **Database**: Database operations and stored procedures
- **Transformer**: XSLT/XQuery transformations
- **Dispatcher**: Service routing and orchestration
- **Logger**: Message logging and auditing
- **Validator**: Data validation
- **Forwarder**: Message forwarding
- **FileReader/FileWriter**: File operations
- **Message/Recorder/Sequencer**: Message handling and sequencing

## Testing

Components can be tested through:
- Web UI component interface for manual testing
- Message sequences for automated testing
- WSDL interface testing for SOAP services
- RESTful component testing

## Important Notes

- Platform uses JBoss/WildFly as application server
- Saxon for XSLT processing
- Supports SOAP, REST, and various data formats (XML, JSON, CSV)
- Build system based on Apache Ant
- Hot deployment available when deployed as exploded directory
- Self-signed certificates used by default (production should use proper certificates)