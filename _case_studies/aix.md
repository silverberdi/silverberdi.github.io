---
title: "AIX: Designing a multi-tenant document platform"
slug: aix
order: "03"
name: "AIX"
summary: "Building a document platform for small teams with large archives, with explicit tenant boundaries and versioned document definitions."
role: "Solutions Architect & Builder"
engagement: "Independent Product"
scope: "Tenant Isolation · Document Modeling · Auditability"
project_status: "In progress"
published: true
---

## 01 · The problem

A small team can have a very large archive. User count, document volume and operational complexity are different dimensions, and AIX has to accommodate them without imposing enterprise overhead on every customer. I started with a narrower question: what has to be true before an organization can trust a document it stores and later retrieves?

## 02 · Decisions and trade-offs

- **Separate platform identity from document operations.** The architecture gives Platform responsibility for identity and tenant registration, and puts authorization for document operations in the Business API. The design uses a dedicated database per organization. That makes the data boundary explicit, at the cost of provisioning, migrations and recovery per tenant. This is an architectural decision, not a claim about a production deployment.
- **Version definitions rather than hard-coding document types.** A document is captured against a particular type version. The domain rule requires both valid metadata for that version and an attached primary file before capture can complete. Versioned definitions give organizations room to change what they capture without reinterpreting old records.
- **Validate a complete API path before building the interface.** The first milestone is to store real bytes and metadata, retrieve them after a restart, and prove that another organization cannot find or open them. This checks decisions that are expensive to retrofit without designing an entire UI on unproven contracts.

## 03 · Evidence and limits

The [backend architecture](https://github.com/silverberdi/AIX/blob/main/docs/architecture/backend-architecture.md) records the boundaries, and the [capture-readiness code](https://github.com/silverberdi/AIX/blob/main/backend/src/AIX.Documents/Domain/DocumentCaptureReadiness.cs) implements the domain check. That is evidence of a domain invariant, not of durable storage, runtime search, production tenant isolation or throughput. The protected document path is an engineering milestone. The first sellable version must let a customer operate a real document workflow, not simply upload a file.
