import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { Stack, Typography, MenuItem } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { creator } from 'src/actions';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import { useSnackbar } from 'src/components/snackbar';
import FormProvider, {
  RHFTextField,
  RHFCheckbox,
} from 'src/components/hook-form';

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
  email: Yup.string().email('Enter a valid email').required('Email is required'),
  phone: Yup.string().required('Phone number is required'),
 website: Yup.string()
  .transform((value, originalValue) => originalValue === '' ? undefined : value)
  .url('Enter a valid URL')
  .notRequired(),
  country: Yup.string().required('Country is required'),
  state: Yup.string(),
  industry: Yup.string().required('Industry is required'),
  organisationDescription: Yup.string().required('Organisation description is required'),
  engagementType: Yup.string().required('Select an engagement type'),
  partnershipDescription: Yup.string().required('Describe your proposed partnership'),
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

      const response = await creator('submitEnquiry', {
        type: 'partnership',
        fullName: data.fullName,
        email: data.email
