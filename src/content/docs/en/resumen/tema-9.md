---
title: 'Topic 9. Connecting pieces: adapter, facade and proxy'
description: Summary of Software Design topic 9 for revision.
sidebar:
  label: '9. Connecting pieces: adapter, facade and proxy'
  order: 9
---

## One object in front of another

| Pattern | Problem | Interface |
|---|---|---|
| [[adaptador\|Adapter]] | Somebody else's class does not fit | Another one: it translates |
| [[fachada\|Facade]] | A complicated set, used from many places | New and simpler |
| [[representante\|Proxy]] | The access to an object has to be controlled | The same one |

- [[tipos-de-representante|Proxies]]: virtual (creates late), protection (permissions), remote (another computer) and caching.
- [[distinguir-envoltorios|Telling them apart]]: by what they do with the interface, not by the drawing.

## Typical mistakes

- Putting business rules into an adapter.
- Turning the facade into a god class.
- Believing that the facade forbids using what is behind.
- Giving the proxy a different interface from that of the real object.
