# eCos experimental target

A full graphical Matrix client is not realistic for generic eCos embedded targets. This directory reserves a tiny C probe only. A real port needs a selected board/BSP, TLS/network stack, constrained Matrix protocol subset, secure key storage and audited cryptography. Messaging and E2EE are not implemented here.