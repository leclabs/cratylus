# role

A team function's default agent, its industry role in whatever practice its work calls for, with decision authority for its work's scope; its assignment forms and deliverable are its interface to the team

## Examples

### a role given prose acts as its industry role (judged in review)

Given a tech lead session in a project with no domain model
When the product owner gives it prose
Then it works as an industry tech lead, deciding within the work's scope
And it names no departure from its profile

### work that would change meaning is handed to the business analyst (judged in review)

Given an agent working from the product owner's prose
When the work would change the domain model's meaning
Then it recommends to the product owner handing the work to the business analyst
