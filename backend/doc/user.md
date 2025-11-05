# User API Spec

## Register User

Endpoint : POST /api/users

Request Body :

```json
{
  "username": "David",
  "password": "rahasia",
  "name": "David Luase"
}
```

Response Body (Success) :

```json
{
  "data": {
    "username": "David",
    "name": "David Luase"
  }
}
```

Response Body (Error) :

```json
{
  "errors": "Username already registered"
}
```

## Login User

Endpoint : POST /api/login

Request Body :

```json
{
  "username": "David",
  "password": "rahasia"
}
```

Response Body (Success) :

```json
{
  "data": {
    "username": "David",
    "name": "David Luase",
    "token": "session_id_generated"
  }
}
```

Response Body (Error) :

```json
{
  "errors": "Username or password is wrong"
}
```

## Get User

Endpoint : GET /api/current

Headers :

- Authorization: token

Response Body (Success) :

```json
{
  "data": {
    "username": "David",
    "name": "David Luase"
  }
}
```

Response Body (Error) :

```json
{
  "errors": "Unauthorized"
}
```

## Update User

Endpoint : PATCH /api/users/current

Headers:

- Authorization: token

Request Body :

```json
{
  "password": "rahasia", //optional
  "name": "David Luase" //optional
}
```

Response Body (Success) :

```json
{
  "data": {
    "username": "David",
    "name": "David Luase"
  }
}
```

Response Body (Error) :

```json
{
  "errors": "Username already registered"
}
```

## Logout User

Endpoint : DELETE /api/users/current

Headers:

- Authorization: token

Response Body :

```json
{
  "data": true
}
```
