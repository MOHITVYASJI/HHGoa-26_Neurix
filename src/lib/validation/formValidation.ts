import type { BuilderData, ValidationError } from '../../types';

export function validateBuilderForm(data: BuilderData): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data.photo) {
    errors.push({ field: 'photo', message: 'Add your photo first.' });
  }

  if (!data.fullName.trim()) {
    errors.push({ field: 'fullName', message: 'Enter your name.' });
  } else if (data.fullName.trim().length < 2) {
    errors.push({ field: 'fullName', message: 'Name must be at least 2 characters.' });
  }

  if (!data.stackRole.trim()) {
    errors.push({ field: 'stackRole', message: 'Tell us your stack or role.' });
  }

  return errors;
}

export function getFieldError(errors: ValidationError[], field: string): string | undefined {
  return errors.find(e => e.field === field)?.message;
}
