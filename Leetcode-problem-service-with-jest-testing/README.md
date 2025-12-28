# Algocode problem setting service



-------------------------

## How routing is working in the project

    - /api/v1/problems/ping
        - beacause the route starts with /api
            /api      -> /v1      -> /problems     -> /ping
            apiRouter -> v1Router -> problemRouter -> problemController -> service layer