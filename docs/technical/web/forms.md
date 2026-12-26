# Forms, dialogs and mutations

How the dashboard edits data. The rules on schemas, mutations and errors are in the
[code style](code-style.md#queries-mutations-forms-and-errors). The source form is the reference:
`apps/dashboard/src/features/content/sources`.

## Schema

`@basango/domain` owns the contract of the API. The form derives its schema from it and only adds what the inputs need, such as
trimming or turning an empty text into an omitted value:

```ts
const sourceFormSchema = z.object({
  description: z
    .string()
    .optional()
    .transform((value) => {
      const trimmed = value?.trim();
      return trimmed ? trimmed : undefined;
    })
    .pipe(createSourceSchema.shape.description),
  name: z.string().trim().pipe(createSourceSchema.shape.name),
  url: z.string().trim().pipe(createSourceSchema.shape.url),
});
```

## Fields

`useZodForm` connects the schema to React Hook Form. Each input is a `Controller` around the `Field` components of
`@basango/ui`:

```tsx
const form = useZodForm(sourceFormSchema, {
  defaultValues: { description: "", name: "", url: "" },
});

<Controller
  control={form.control}
  name="name"
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={field.name}>Name</FieldLabel>
      <Input
        {...field}
        aria-invalid={fieldState.invalid}
        disabled={createSource.isPending}
        id={field.name}
      />
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>
```

Always set `aria-invalid` and show the `FieldError`. End the form with `SubmitButton`, whose `isSubmitting` shows the progress.

## Mutation

```ts
const createSource = useMutation(
  trpc.sources.create.mutationOptions({
    onError(error) {
      toast.error(error.message ?? "Unable to create source.");
    },
    onSuccess() {
      toast.success("Source created successfully.");
      queryClient.invalidateQueries({ queryKey: trpc.sources.list.queryKey() });
      form.reset();
      onSuccess?.();
    },
  }),
);
```

Pass the values with `form.handleSubmit((values) => createSource.mutate(values))`. The toasts come from Sonner, whose `Toaster` is
already mounted for the whole application.

## Dialogs

A dialog that a link must be able to open keeps its state in the URL, through Nuqs. `?createSource=true` opens this one from any
page that renders it:

```ts
export function useSourceParams() {
  const [params, setParams] = useQueryStates({
    createSource: parseAsBoolean,
  });

  return { ...params, setParams };
}
```

The dialog reads `createSource`, opens with `setParams({ createSource: true })` and closes with `setParams(null)`. Its form
receives `onSuccess` and does not know that it is in a dialog. Keep the state of any other dialog in its owner component.
