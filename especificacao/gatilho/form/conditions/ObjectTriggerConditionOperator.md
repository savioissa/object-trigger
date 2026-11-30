# ObjectTriggerConditionOperator

### Purpose

Enum of the operator of a trigger condition, in `ObjectTriggerConditionDTO.operator`. Defines the options of the `app-object-trigger-operator` select (`app-object-trigger-operator.md`), the order they appear in and how many values each operator requires in the Value field of `app-object-trigger-condition` (`app-object-trigger-condition.md`).

### Values

The options are the same for any category and appear in the enum order.

| Enum | Option | Tag | Required Values Count |
| :---- | :---- | :---- | :---- |
| 1 | Present | `portal.generic.label.operator-present` | 0 |
| 2 | Absent | `portal.generic.label.operator-absent` | 0 |
| 3 | Equal to | `portal.generic.label.equal` | 1 |
| 4 | Not equal | `portal.generic.label.operator-different` | 1 |
| 5 | Greater than | `portal.generic.label.greater-than` | 1 |
| 6 | Greater than or equal to | `iclass.generic.label.greater-than-or-equal-to` | 1 |
| 7 | Less than | `portal.generic.label.less-than` | 1 |
| 8 | Less than or equal to | `iclass.generic.label.less-than-or-equal-to` | 1 |
| 9 | Between | `iclass.generic.label.between` | 2 |
| 10 | Between or equal | `portal.generic.label.operator-between-or-equal` | 2 |
| 11 | Is equal to (case-insensitive) | `portal.generic.label.operator-equal-ignore-case` | 1 |
| 12 | Is not equal to (case-insensitive) | `portal.generic.label.operator-not-equal-ignore-case` | 1 |

### Required Values Count

| Count | Operators | Value field of the condition |
| :---- | :---- | :---- |
| 0 | Present, Absent | Empty and disabled; `value1` and `value2` stay empty |
| 1 | Equal to, Not equal, Greater than, Greater than or equal to, Less than, Less than or equal to, Is equal to (case-insensitive), Is not equal to (case-insensitive) | One field, required, in `value1` |
| 2 | Between, Between or equal | Two fields, "From" and "To", required, in `value1` and `value2` |
