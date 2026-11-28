import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { Stack, Typography, MenuItem } from '@mui/material';
import { LoadingButton } from '@mui/lab';

import { creator } from 'src/actions';
import FormProvider, {
  RHFTextField,
  RHFCheckbox,
} from 'src/components/hook-form';
import { useSnackbar } from 'src/components/snackbar';

const engagementTypes = [
  'Strategic Partnership',
  'Institutional Collaboration',
  'Sponsorship',
  'Service Provider',
  'Business Collaboration',
  'Customer Enquiry',
  'Other',
];

const PartnerSchema = Yup.object().shape({
  fullName: Yup.string().required('Full name is required'),
  organisationName: Yup.string().required('Organisation is required'),
  email: Yup.string()
    .email('Enter a valid email')
    .required('Email is required'),
  phone: Yup.string().required('Phone number is required'),
  website: Yup.string()
    .transform((value, originalValue) =>
      originalValue === '' ? undefined : value
    )
    .url('Enter a valid URL')
    .notRequired(),
  country: Yup.string().required('Country is required'),
  state: Yup.string(),
  industry: Yup.string().required('Industry is required'),
  organisationDescription: Yup.string().required(
    'Organisation description is required'
  ),
  engagementType: Yup.string().required('Select an engagement type'),
  partnershipDescription: Yup.string().required(
    'Describe your proposed partnership'
  ),
  objectives: Yup.string().required('Partnership objectives are required'),
  contribution: Yup.string().required('Proposed contribution is required'),
  targetAudience: Yup.string().required('Target audience is required'),
  timeline: Yup.string().required('Proposed timeline is required'),
  additionalInformation: Yup.string(),
  privacyConsent: Yup.boolean().oneOf([true], 'Consent is required'),
});

type FormValues = Yup.InferType<typeof PartnerSchema>;

const defaultValues: FormValues = {
  fullName: '',
  organisationName: '',
  email: '',
  phone: '',
  website: '',
  country: '',
  state: '',
  industry: '',
  organisationDescription: '',
  engagementType: '',
  partnershipDescription: '',
  objectives: '',
  contribution: '',
  targetAudience: '',
  timeline: '',
  additionalInformation: '',
  privacyConsent: false,
};

export default function PartnerEnquiryForm() {
  const { enqueueSnackbar } = useSnackbar();

  const methods = useForm<FormValues>({
    resolver: yupResolver(PartnerSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = async (data: FormValues) => {
    try {
      const { privacyConsent, ...details } = data;

      await creator('submitEnquiry', {
        type: 'partnership',
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        country: data.country,
        state: data.state,
        organisationName: data.organisationName,
        details: {
          ...details,
          privacyConsent,
        },
      });

      enqueueSnackbar(
        'Your partnership enquiry has been submitted successfully.',
        { variant: 'success' }
      );

      reset(defaultValues);
    } catch (error) {
      enqueueSnackbar(
        'Unable to submit your enquiry. Please try again.',
        { variant: 'error' }
      );
    }
  };

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={3}>
        <Typography variant="h6">
          Contact Information
        </Typography>

        <RHFTextField name="fullName" label="Full Name" />

        <RHFTextField
          name="organisationName"
          label="Organisation / Business Name"
        />

        <RHFTextField name="email" label="Email Address" />

        <RHFTextField name="phone" label="Phone Number" />

        <RHFTextField name="website" label="Website (Optional)" />

        <RHFTextField name="country" label="Country" />

        <RHFTextField name="state" label="State" />

        <Typography variant="h6">
          Organisation Information
        </Typography>

        <RHFTextField name="industry" label="Industry / Sector" />

        <RHFTextField
          name="organisationDescription"
          label="Tell us about your organisation"
          multiline
          rows={3}
        />

        <Typography variant="h6">
          Proposed Partnership
        </Typography>

        <RHFTextField
          name="engagementType"
          label="Type of Engagement"
          select
        >
          {engagementTypes.map((type) => (
            <MenuItem key={type} value={type}>
              {type}
            </MenuItem>
          ))}
        </RHFTextField>

        <RHFTextField
          name="partnershipDescription"
          label="Describe your proposed partnership"
          multiline
          rows={3}
        />

        <RHFTextField
          name="objectives"
          label="What are the objectives of this partnership?"
          multiline
          rows={3}
        />

        <RHFTextField
          name="contribution"
          label="What would your organisation contribute?"
          multiline
          rows={3}
        />

        <RHFTextField
          name="targetAudience"
          label="Who would this partnership target?"
          multiline
          rows={2}
        />

        <RHFTextField
          name="timeline"
          label="Proposed Timeline"
          multiline
          rows={2}
        />

        <RHFTextField
          name="additionalInformation"
          label="Additional Information (Optional)"
          multiline
          rows={3}
        />

        <RHFCheckbox
          name="privacyConsent"
          label="I consent to THRIVE collecting and processing the information provided to respond to my enquiry."
        />

        <LoadingButton
          type="submit"
          size="large"
          variant="contained"
          loading={isSubmitting}
        >
          Submit Partnership Enquiry
        </LoadingButton>
      </Stack>
    </FormProvider>
  );
}