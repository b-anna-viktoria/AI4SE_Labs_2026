# dragon-rider-store-titan-hold-griffin-seal guidance

## Purpose
AWS Systems Manager Parameter Store integration.

## Main files/components
Direct files: `pom.xml`. Main subfolders: `src`. `pom.xml` declares the artifact, module dependencies, and test/build configuration.

## Coding conventions
Java 8 and Maven conventions from the parent apply. Keep module code under its existing `org.dragonrider` package, retain existing license headers, and declare module-specific dependencies only in this POM.

## Important dependencies
Parent `dragon-rider-parent`; artifact `dragon-rider-store-titan-hold-griffin-seal`. Direct dependencies: org.dragon-rider:dragon-rider-core, org.apache.httpcomponents:httpclient, com.amazonaws:aws-java-sdk-ssm, org.dragon-rider:dragon-rider-test, junit:junit, org.slf4j:jcl-over-slf4j, ch.qos.logback:logback-classic, org.mockito:mockito-core; additional dependencies are listed in this module pom.xml. Provider-specific integration: AWS Systems Manager SDK (keep it isolated to this adapter). Common versions are managed by the parent POM.

## Common modification patterns
Implement the existing core store/cache/property contract; keep vendor SDK and configuration confined to this adapter. Preserve serialization, key/namespace, resource lifecycle, and failure semantics; update provider tests and samples together.

## Testing considerations
Run `mvn -pl dragon-rider-store-titan-hold-griffin-seal -am test` from the dragon-rider root. For adapters, isolate/mock external services in focused tests; run integration checks only when the service is available.
