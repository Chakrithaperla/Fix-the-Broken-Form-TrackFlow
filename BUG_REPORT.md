## Bug 1: Empty Submission

Issue:
Form submits even when fields are empty.

Root Cause:
validate() function does not properly check required fields OR its result is ignored in handleSubmit.

---

## Bug 2: Double Submission

Issue:
Multiple API calls on double click.

Root Cause:
loading state is not set before async call and button is not disabled.