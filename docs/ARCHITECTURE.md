# Architecture

A static gallery imports only visible standalone modules. Each component owns its own state through form-associated custom-element internals and shadow DOM. Embedded WebP images and optional local synthesis eliminate runtime requests. The catalog maps independent packages to gallery cards and full demonstrations. No external runtime library is needed.

Source artwork is retained separately for maintainability, even though shipped component files embed it. User input is the authority for motion.
