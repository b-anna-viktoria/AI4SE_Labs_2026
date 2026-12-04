# dragon-rider-webapi guidance

## Purpose
REST/JAX-RS API contracts, resources, and API security integration.

## Main files/components
Direct files: `pom.xml`. Main subfolders: `src`. `pom.xml` declares the artifact, module dependencies, and test/build configuration.

## Coding conventions
Java 8 and Maven conventions from the parent apply. Keep module code under its existing `org.dragonrider` package, retain existing license headers, and declare module-specific dependencies only in this POM.

## Important dependencies
Parent `dragon-rider-parent`; artifact `dragon-rider-webapi`. Direct dependencies: org.dragon-rider:dragon-rider-core, javax.ws.rs:jsr311-api, io.swagger:swagger-annotations, io.swagger:swagger-jaxrs, com.fasterxml.jackson.core:jackson-annotations, javax.annotation:jsr250-api, org.dragon-rider:dragon-rider-utils-json, junit:junit. Common versions are managed by the parent POM.

## Common modification patterns
Keep routes/contracts, request validation, serialization, security, and UI/API consumers aligned. Preserve existing wire formats and avoid leaking persistence details into endpoints.

## Testing considerations
Run `mvn -pl dragon-rider-webapi -am test` from the dragon-rider root. For adapters, isolate/mock external services in focused tests; run integration checks only when the service is available.
