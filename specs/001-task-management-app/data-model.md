# Task Management Application Data Model

## Entities

### `Task`
Represents an actionable item of work.

**Fields**:
- `id`: UUID or Long (Primary Key, system generated)
- `title`: String (Required, cannot be empty/blank)
- `description`: String (Optional)
- `priority`: Integer (Required, restricted strictly to range `[1, 5]`)
- `dueDate`: DateTime / ISO 8601 String (Required, must evaluate to a future date relative to the server time during creation/update)
- `status`: String/Enum (Required, strictly mapped to: `Pending`, `In Progress`, `Completed`. Default is `Pending`).

## Relationships
- None for the MVP. The Task is an independent root aggregate.

## State Transitions
- A task can freely transition between the three statuses (`Pending` <-> `In Progress` <-> `Completed`) at any time via a pure Update action.
