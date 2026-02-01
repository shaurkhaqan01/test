import { CheckboxField } from "./checkbox-field";
import { DatePickerField } from "./date-picker-field";
import { DaySelectorField } from "./day-selector-field";
import { InputField } from "./input-field";
import { OTPField } from "./otp-field";
import { RadioGroupField } from "./radio-field";
import { SelectField } from "./select-field";
import { NestedSelectField, SelectGroupField } from "./select-group-field";
import { SwitchField } from "./switch-field";
import { TextareaField } from "./textarea-field";

export const Field = {
  Text: InputField,
  Select: SelectField,
  Switch: SwitchField,
  SelectGroup: SelectGroupField,
  NestedSelect: NestedSelectField,
  DatePicker: DatePickerField,
  Textarea: TextareaField,
  Checkbox: CheckboxField,
  RadioGroup: RadioGroupField,
  DaySelector: DaySelectorField,
  OTP: OTPField,
};
