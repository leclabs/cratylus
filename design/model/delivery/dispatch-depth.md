# dispatch depth

The harness's limit on generations of dispatch, at least the team's two: the business analyst's dispatch of a tech lead, and the tech lead's of a software engineer, a test engineer or a code reviewer; a user installation raises a shorter one in the harness's own settings and names it, a project installation names it as the next step, and a session starting under a shorter one escalates it to the product owner

## Examples

### install raises a short dispatch depth

Given a harness whose dispatch depth is 1
When install runs at user scope
Then the harness's dispatch depth is 2, and install names the change

### install keeps a sufficient dispatch depth

Given a harness whose dispatch depth is 3
When install runs at user scope
Then the harness's dispatch depth stays 3

### a project installation names a short dispatch depth

Given a harness whose dispatch depth is 1
When install runs at project scope
Then the harness's dispatch depth stays 1, and install names raising it to 2 as the next step

### a session escalates a short dispatch depth

Given cratylus installed, and the harness's dispatch depth lowered to 1 since
When an agent's session starts
Then the session names to the product owner that its dispatch depth falls short of the team's two
