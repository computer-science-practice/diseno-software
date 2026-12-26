---
title: 'Topic 12. Communicating objects: observer, iterator, command and null object'
description: Summary of Software Design topic 12 for revision.
sidebar:
  label: '12. Communicating objects: observer, iterator, command and null object'
  order: 12
---

## Talking without knowing one another

| Pattern | What there is no need to know |
|---|---|
| [[observador\|Observer]] | Who is interested in a change |
| [[iterador\|Iterator]] | How a collection is kept |
| [[patron-orden\|Command]] | What a request does and when it will be done |
| [[objeto-nulo\|Null object]] | Whether the object is there or not |

- [[empujar-o-tirar|The notification]] carries the data, or only says there is a change.
- [[cuidados-del-observador|Precautions]]: signing off, not relying on the order, not causing chains.
- [[deshacer-con-ordenes|Undoing]]: a stack of commands done; to redo, another one of those undone.
- [[elegir-como-comunicar|Command and strategy]]: the command says what to do, and the strategy, how.

## Typical mistakes

- Notifying before the change is finished.
- Returning the internal list instead of an iterator.
- A command that does not keep the previous value and cannot be undone.
- A null object where an error should be raised.
