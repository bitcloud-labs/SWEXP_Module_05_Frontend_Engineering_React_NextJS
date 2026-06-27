import { describe, it, expect } from 'vitest';
import { validate, submitReducer, type SubmitState } from '../src/orderForm';

describe('lab 09 — validate', () => {
  it('passes a valid form', () => {
    expect(validate({ email: 'a@b.com', amount: '25' })).toEqual({});
  });
  it('flags a bad email', () => {
    expect(validate({ email: 'nope', amount: '25' }).email).toBe('Enter a valid email');
  });
  it('flags a missing / non-numeric amount', () => {
    expect(validate({ email: 'a@b.com', amount: '' }).amount).toBe('Amount is required');
    expect(validate({ email: 'a@b.com', amount: 'abc' }).amount).toBe('Amount is required');
  });
  it('flags a non-positive amount', () => {
    expect(validate({ email: 'a@b.com', amount: '0' }).amount).toBe('Amount must be positive');
    expect(validate({ email: 'a@b.com', amount: '-5' }).amount).toBe('Amount must be positive');
  });
});

describe('lab 09 — submitReducer (discriminated union state machine)', () => {
  const idle: SubmitState = { status: 'idle' };
  it('submit → submitting', () => {
    expect(submitReducer(idle, { type: 'submit' })).toEqual({ status: 'submitting' });
  });
  it('succeed → success', () => {
    expect(submitReducer({ status: 'submitting' }, { type: 'succeed' })).toEqual({
      status: 'success',
    });
  });
  it('fail → error with a message', () => {
    expect(submitReducer({ status: 'submitting' }, { type: 'fail', message: 'boom' })).toEqual({
      status: 'error',
      message: 'boom',
    });
  });
  it('reset → idle', () => {
    expect(submitReducer({ status: 'error', message: 'x' }, { type: 'reset' })).toEqual(idle);
  });
});
