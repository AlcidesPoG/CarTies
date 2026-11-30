import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from './input';
import { useController, UseControllerProps } from 'react-hook-form';
import { Textarea } from './textarea';

type Props = {
    label?: string;
    type?: string;
    rows?: number;
    placeholder?: string;
    multiline?: boolean;
    minDate?: Date;
} & UseControllerProps

export default function AppTextInput(props: Props) {
    const {label, multiline, rows, placeholder, type, minDate, ...controllerProps} = props;
    const {field, fieldState} = useController({...controllerProps, defaultValue:""});


    return (
        <div>
            <Field data-invalid={!!fieldState.error}>
                {label && <FieldLabel htmlFor={label}>{label}</FieldLabel>}
                {multiline ? (
                    <Textarea {...field} id={props.name} rows = {rows} placeholder = {placeholder} aria-invalid={!!fieldState.error} />
                ) : (
                <Input  id="{props.name}"
                {...field} 
                onChange={e => {
                    const value = e.target.value;
                    field.onChange(type === "number" ? Number(value): value)
                }}
                min={minDate?.toISOString().slice(0,16)} 
                type={type} 
                placeholder={placeholder} 
                aria-invalid={!!fieldState.error} />
                )
                }
                <FieldError>{fieldState.error?.message as string}</FieldError>
            </Field>
        </div>
    );
}

