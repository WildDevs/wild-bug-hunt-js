export class ValidationError extends Error {}

export function statusForError(error) {
  if (error instanceof ValidationError) {
    return 400;
  }

  return 500;
}

export function createUser(body) {
  try {
    if (!body.email) {
      throw new ValidationError('email is required');
    }

    return { status: 201, body: { email: body.email } };
  } catch (error) {
    return {
      status: statusForError(error),
      body: { error: error.message },
    };
  }
}
