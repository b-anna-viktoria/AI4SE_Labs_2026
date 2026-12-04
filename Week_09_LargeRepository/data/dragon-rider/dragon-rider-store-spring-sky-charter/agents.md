# dragon-rider-store-spring-sky-charter guidance

## Purpose
Spring Cloud Config integration project that exposes DragonRider properties through Spring property sources and an EnvironmentRepository.

## Main files/components
`pom.xml` defines this module; `.springBeans` is IDE metadata. Java components include `DragonRiderBootstrapConfiguration`, `DragonRiderPropertySource`, `DragonRiderPropertySourceLocator`, `DragonRiderEnvironmentRepository`, and `DragonRiderPropertyStoreSpringConfig`. Runtime registration/configuration is in `src/main/resources/META-INF/spring.factories` and `src/main/resources/application.properties`.

## Coding conventions
Keep the Spring Cloud Config adapter separate from DragonRider core. Match Java 8 and existing Spring configuration style; preserve property-source precedence, refresh/bootstrap behavior, classpath registrations, and Apache headers.

## Important dependencies
Parent `org.dragon-rider:dragon-rider-parent:1.6.6-SNAPSHOT`; module artifact `org.dragon-rider:dragon-rider-store-spring-sky-charter`. Direct dependencies: org.dragon-rider:dragon-rider-spring-boot-starter, org.dragon-rider:dragon-rider-utils-json, org.springframework.cloud:spring-cloud-config-server, junit:junit (test), commons-logging:commons-logging, org.dragon-rider:dragon-rider-test (test), org.slf4j:jcl-over-slf4j (test), ch.qos.logback:logback-classic (test), org.springframework:spring-test (test). This module is not listed in the root reactor POM; its pinned parent must be resolvable for an independent Maven build.

## Common modification patterns
When changing property lookup, keep `DragonRiderPropertySource` and `DragonRiderPropertySourceLocator` behavior aligned. When changing server-side reads/writes, follow the `EnvironmentRepository` contract. If a configuration/bootstrap class changes, update `spring.factories` or application properties only when its registration/defaults actually change.

## Testing considerations
No module test source files are currently present. Add focused JUnit/Spring tests for property lookup, configuration loading, and EnvironmentRepository behavior when changing these paths. Build with `mvn test` from this module after confirming parent `1.6.6-SNAPSHOT` is available; a root `mvn test` does not include this project.
