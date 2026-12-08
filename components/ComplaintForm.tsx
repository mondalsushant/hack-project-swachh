'use client';
import React, {useId, useState} from 'react';
import {Checkmark, WarningAlt} from '@carbon/icons-react';
import type {Strings} from '../lib/strings';
import type {Category, Language, Ward} from '../types';

// Defines the maximum allowed length for a complaint note.
const MAX_NOTE_LENGTH = 200;

// Lists the four waste complaint categories in display order.
const CATEGORIES: readonly Category[] = [
  'overflowing-bin',
  'mixed-dumping',
  'missed-pickup',
  'market-waste',
];

// Defines props for ComplaintForm.
interface ComplaintFormProps {
  readonly language: Language;
  readonly onAddComplaint: (wardId: number, category: Category, note: string) => string;
  readonly strings: Strings;
  readonly wards: readonly Ward[];
}

// Renders the waste spot reporting form with validation and instant feedback.
export function ComplaintForm({
  language,
  onAddComplaint,
  strings,
  wards,
}: ComplaintFormProps): React.ReactElement {
  const wardFieldId: string = useId();
  const wardErrorId: string = useId();
  const noteFieldId: string = useId();
  const noteHelperId: string = useId();
  const noteErrorId: string = useId();
  const [selectedWardId, setSelectedWardId] = useState<string>('');
  const [wardTouched, setWardTouched] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [note, setNote] = useState<string>('');
  const [savedId, setSavedId] = useState<string | null>(null);
  const isWardInvalid: boolean = wardTouched && selectedWardId === '';
  const isNoteInvalid: boolean = note.length > MAX_NOTE_LENGTH;
  const isFormValid: boolean = selectedWardId !== '' && selectedCategory !== null && !isNoteInvalid;

  // Handles form submission and resets inputs after saving.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    if (!isFormValid || selectedCategory === null) {
      setWardTouched(true);
      return;
    }

    const wardIdNumber: number = Number(selectedWardId);
    const createdId: string = onAddComplaint(wardIdNumber, selectedCategory, note.trim());
    setSelectedWardId('');
    setWardTouched(false);
    setSelectedCategory(null);
    setNote('');
    setSavedId(createdId);
  }

  return (
    <form className="card complaint-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor={wardFieldId}>{strings.wardLabel}</label>
        <select
          id={wardFieldId}
          value={selectedWardId}
          className={isWardInvalid ? 'invalid' : undefined}
          aria-invalid={isWardInvalid ? 'true' : undefined}
          aria-describedby={isWardInvalid ? wardErrorId : undefined}
          onBlur={(): void => {
            setWardTouched(true);
          }}
          onChange={(event: React.ChangeEvent<HTMLSelectElement>): void => {
            setSelectedWardId(event.target.value);
            setWardTouched(true);
            setSavedId(null);
          }}
        >
          <option value="">{strings.wardPlaceholder}</option>
          {wards.map((ward: Ward): React.ReactElement => {
            const label: string = language === 'hi' ? ward.nameHi : ward.nameEn;
            return (
              <option key={ward.id} value={String(ward.id)}>
                {ward.id}. {label}
              </option>
            );
          })}
        </select>
        {isWardInvalid ? (
          <p id={wardErrorId} className="field-error">
            <WarningAlt size={16} aria-hidden="true" />
            <span>{strings.wardError}</span>
          </p>
        ) : null}
      </div>
      <fieldset className="field category-fieldset">
        <legend>{strings.categoryLabel}</legend>
        <div className="category-grid">
          {CATEGORIES.map((category: Category): React.ReactElement => {
            const isPressed: boolean = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={isPressed ? undefined : 'secondary'}
                aria-pressed={isPressed}
                onClick={(): void => {
                  setSelectedCategory(category);
                  setSavedId(null);
                }}
              >
                {strings.categories[category]}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor={noteFieldId}>{strings.noteLabel}</label>
        <textarea
          id={noteFieldId}
          value={note}
          className={isNoteInvalid ? 'invalid' : undefined}
          aria-invalid={isNoteInvalid ? 'true' : undefined}
          aria-describedby={isNoteInvalid ? `${noteHelperId} ${noteErrorId}` : noteHelperId}
          onChange={(event: React.ChangeEvent<HTMLTextAreaElement>): void => {
            setNote(event.target.value);
            setSavedId(null);
          }}
        />
        <div className="note-meta">
          <p id={noteHelperId} className="helper">
            {strings.noteHelper}
          </p>
          <p className="helper mono">{strings.noteCounter(note.length, MAX_NOTE_LENGTH)}</p>
        </div>
        {isNoteInvalid ? (
          <p id={noteErrorId} className="field-error">
            <WarningAlt size={16} aria-hidden="true" />
            <span>{strings.noteError}</span>
          </p>
        ) : null}
      </div>
      <div className="form-actions">
        <button type="submit" disabled={!isFormValid}>
          {strings.submitButton}
        </button>
        <p className="helper">{strings.privacyNotice}</p>
      </div>
      {savedId !== null ? (
        <p className="field-valid">
          <Checkmark size={16} aria-hidden="true" />
          <span>{strings.savedMessage(savedId)}</span>
        </p>
      ) : null}
    </form>
  );
}
