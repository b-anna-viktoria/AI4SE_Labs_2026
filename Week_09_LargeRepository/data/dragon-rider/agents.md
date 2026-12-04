# DragonRider project guidance

## Purpose and architecture
This repository is the DragonRider Java feature-flipping library, built as a Maven multi-module project. The parent artifact is `org.dragon-rider:dragon-rider-parent` (Feature Flipping); modules target Java 8. `dragon-rider-core` owns the public `DragonRider` facade and shared feature, property, vault, strategy, authorization, cache, configuration, and audit contracts. Provider and integration modules implement those contracts without moving provider-specific dependencies into core. The web, REST, console, monitoring, Spring, JSON, and rule-engine modules are separate adapters. Persistence/cache providers include Consul, CouchDB, Ignite, Archaius, HBase, Commons Configuration, Neo4j, Redis, Ehcache/JCache, MongoDB, Cassandra, Spring Cloud Config, Hazelcast, AWS SSM/DynamoDB, JDBC, and Elasticsearch.

The Maven reactor modules are: `dragon-rider-core`, `dragon-rider-rune-ward`, `dragon-rider-test`, `dragon-rider-herald-hall`, `dragon-rider-citadel-watch`, `dragon-rider-web`, `dragon-rider-webapi`, `dragon-rider-webapi-gryphon-codex`, `dragon-rider-utils-json`, `dragon-rider-security-spring`, `dragon-rider-strategy-oracle-brew`, and the `dragon-rider-store-*` provider modules listed in the root POM. `dragon-rider-store-spring-sky-charter` is a sibling project with its own POM but is not listed in the root reactor; its POM pins parent version `1.6.6-SNAPSHOT`, so root reactor builds do not cover it and independent builds must resolve that parent. The root `pom.xml` aggregates the listed modules and centralizes dependency/plugin versions; keep reactor membership and inter-module dependencies consistent when adding or moving a module.

## Main files and components
- `pom.xml`: parent POM, reactor module list, Java/compiler level, dependency and plugin management.
- `.java-version`: expected Java runtime selection.
- `dragon-rider-core`: core API and shared domain behavior.
- `dragon-rider-web`, `dragon-rider-webapi`, `dragon-rider-herald-hall`, `dragon-rider-citadel-watch`: user-facing and operational adapters.
- `dragon-rider-store-*`: optional storage/cache providers; provider-specific configuration belongs with its adapter.
- `dragon-rider-store-spring-sky-charter`: separate Spring Cloud Config integration project, currently outside the root reactor.
- `dragon-rider-test`: reusable test support; `dragon-rider-utils-json` and `dragon-rider-security-spring` provide shared integrations.

## Project-wide conventions
- Preserve Java 8 source/target compatibility and the existing Maven parent/dependency-management conventions. Do not upgrade language or framework baselines as part of an unrelated change.
- Follow existing Java naming, package-to-directory mapping, formatting, and Apache license-header patterns. Preserve public API compatibility unless a behavior change is explicitly intended.
- Keep core contracts provider-neutral. Put integration-specific code/configuration in the owning adapter module and declare dependencies in that module's `pom.xml`.
- Match the existing Spring/XML, JAX-RS, JSP/Thymeleaf, and legacy JavaScript patterns in the affected module instead of introducing a competing framework or dependency.
- Treat configuration keys, serialized JSON, database schemas, REST endpoints, and service-provider registrations as compatibility surfaces. Update consumers and tests together when changing them.

## Common modification patterns
1. Identify the owning module and its public contract before editing. For an adapter, follow the corresponding core abstraction and neighboring provider implementations.
2. Add or update focused tests in the module's existing `src/test/java` package; use `src/test/resources` for fixtures/configuration. Keep test-only dependencies scoped to tests.
3. If adding a Maven module, update the parent `<modules>` list, inherit the existing parent, and add dependencies only where used. Avoid unrelated dependency/version churn.
4. For web resources, keep templates, static assets, and Java controllers aligned; for persistence changes, preserve configuration and serialization compatibility.

## Testing
- Run the full reactor when practical: `mvn test` from this directory.
- For a focused module and its reactor prerequisites: `mvn -pl <module-name> -am test` (for example `mvn -pl dragon-rider-core -am test`).
- Test behavior at the owning abstraction and provider boundary. Resource-only, UI, database, or external-service changes may also need the module's integration/manual smoke checks; do not claim remote-service behavior is covered by unit tests alone.
