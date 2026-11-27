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

const registrationStatuses = [
  'Not yet registered',
  'Business Name registered',
  'Limited Liability Company registered',
  'Other',
  'Unsure',
];

const businessStructures = [
  'Business Name',
  'Limited Liability Company',
  'Unsure / Need Guidance',
];

const assistanceTypes = [
  'Business Name Registration',
  'Company Incorporation',
  'Registration Documentation',
  'Post-Registration Guidance',
  'General Formalisation Advice',
];

const FormalisationSchema = Yup.object().shape({
  fullName: Yup.string().required('Full name is required'),
  email: Yup.string().email('Enter a valid email').required('Email is required'),
  phone: Yup.string().required('Phone number is required'),
  businessName: Yup.string().required('Business name is required'),
  country: Yup.string().required('Country is required'),
  state: Yup.string().required('State / Region is required'),
  industry: Yup.string().required('Business industry is required'),
  businessDescription: Yup.string().required('Business description is required'),
  businessStructure: Yup.string().required('Select a business structure'),
  registrationStatus: Yup.string().required('Select your registration status'),
  proposedBusinessName: Yup.string().when('registrationStatus', {
    is: 'Not yet registered',
    then: (schema) => schema.required('Proposed business name is required'),
    otherwise: (schema) => schema.notRequired(),
  }),
  assistanceType: Yup.string().required('Select the assistance you need'),
  numberOfOwners: Yup.string().required('Number of owners is required'),
  documentationAvailable: Yup.string().required(
    'Please indicate whether documentation is available'
  ),
  additionalInformation: Yup.string(),
  privacyConsent: Yup.boolean().oneOf([true], 'Consent is required'),
});

type FormValues = Yup.InferType<typeof FormalisationSchema>;

const defaultValues: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  businessName: '',
  country: '',
  state: '',
  industry: '',
  businessDescription: '',
  businessStructure: '',
  registrationStatus: '',
  proposedBusinessName: '',
  assistanceType: '',
  numberOfOwners: '',
  documentationAvailable: '',
  additionalInformation: '',
  privacyConsent: false,
};

export default function FormalisationEnquiryForm() {
  const { enqueueSnackbar } = useSnackbar();

  const methods = useForm<FormValues>({
    resolver: yupResolver(FormalisationSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    reset,
    watch,
    formState: { isSubmitting },
  } = methods;

  const registrationStatus = watch('registrationStatus');

  const onSubmit = async (data: FormValues) => {
    try {
      const { privacyConsent, ...details } = data;

      const response = await creator('submitEnquiry', {
        type: 'formalisation',
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        country: data.country,
        state: data.state,
        organisationName: data.businessName,
        details: {
          ...details,
          privacyConsent,
        },
      });

      enqueueSnackbar(
        `Enquiry submitted successfully. Reference: ${response.reference}`,
        { variant: 'success' }
      );

      reset(defaultValues);
    } catch (error: any) {
      enqueueSnackbar(error?.message || 'Unable to submit your enquiry.', {
        variant: 'error',
      });
    }
  };

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={3}>
        <Typography variant="h4">Business Formalisation</Typography>

        <Typography variant="body2" color="text.secondary">
          Tell us about your business and the registration or formalisation
          support you need.
        </Typography>

        <RHFTextField name="fullName" label="Full Name" />
        <RHFTextField name="email" label="Email Address" />
        <RHFTextField name="phone" label="Phone Number" />
        <RHFTextField name="businessName" label="Business Name" />
        <RHFTextField name="country" label="Country" />
        <RHFTextField name="state" label="State / Region" />
        <RHFTextField name="industry" label="Business Industry" />

        <RHFTextField
          name="businessDescription"
          label="Describe Your Business"
          multiline
          rows={3}
        />

        <RHFTextField
          name="businessStructure"
          label="Desired Business Structure"
          select
        >
          {businessStructures.map((structure) => (
            <MenuItem key={structure} value={structure}>
              {structure}
            </MenuItem>
          ))}
        </RHFTextField>

        <RHFTextField
          name="registrationStatus"
          label="Current Registration Status"
          select
        >
          {registrationStatuses.map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </RHFTextField>

        {registrationStatus === 'Not yet registered' && (
          <RHFTextField
            name="proposedBusinessName"
            label="Proposed Business Name"
          />
        )}

        <RHFTextField
          name="assistanceType"
          label="Type of Assistance Required"
          select
        >
          {assistanceTypes.map((type) => (
            <MenuItem key={type} value={type}>
              {type}
            </MenuItem>
          ))}
        </RHFTextField>

        <RHFTextField
          name="numberOfOwners"
          label="Number of Business Owners"
          select
        >
          {['1', '2', '3', '4', '5 or more'].map((number) => (
            <MenuItem key={number} value={number}>
              {number}
            </MenuItem>
          ))}
        </RHFTextField>

        <RHFTextField
          name="documentationAvailable"
          label="Do You Have Any Registration Documentation?"
          select
        >
          {['Yes', 'No', 'Not sure'].map((answer) => (
            <MenuItem key={answer} value={answer}>
              {answer}
            </MenuItem>
          ))}
        </RHFTextField>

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
          Submit Enquiry
        </LoadingButton>
      </Stack>
    </FormProvider>
  );
}
