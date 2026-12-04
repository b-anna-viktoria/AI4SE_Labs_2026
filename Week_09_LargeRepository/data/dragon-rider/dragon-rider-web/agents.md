# dragon-rider-web guidance

## Purpose
Web user interface: Java web components, controllers, tag libraries, templates, and static assets.

## Main files/components
Direct files: `pom.xml`. Main subfolders: `src`. `pom.xml` declares the artifact, module dependencies, and test/build configuration.

## Coding conventions
Java 8 and Maven conventions from the parent apply. Keep module code under its existing `org.dragonrider` package, retain existing license headers, and declare module-specific dependencies only in this POM.

## Important dependencies
Parent `dragon-rider-parent`; artifact `dragon-rider-web`. Direct dependencies: org.dragon-rider:dragon-rider-core, commons-io:commons-io, commons-fileupload:commons-fileupload, javax.servlet:servlet-api, javax.servlet.jsp:jsp-api, javax.servlet:jstl, javax.activation:activation, javax.xml.bind:jaxb-api; additional dependencies are listed in this module pom.xml. Common versions are managed by the parent POM.

## Common modification patterns
Keep routes/contracts, request validation, serialization, security, and UI/API consumers aligned. Preserve existing wire formats and avoid leaking persistence details into endpoints.

## Testing considerations
Run `mvn -pl dragon-rider-web -am test` from the dragon-rider root. For adapters, isolate/mock external services in focused tests; run integration checks only when the service is available.
