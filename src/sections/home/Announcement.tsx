import ChevronLeft from '@mui/icons-material/ChevronLeft';
import ChevronRight from '@mui/icons-material/ChevronRight';
import { Button, Grid } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/system';
import { useRef } from 'react';
import { IBlogPost } from 'src/@types/blog';
import Carousel, { CarouselDots } from 'src/components/carousel';
import { BlogPostCard } from '../blog';

interface Props {
  posts: IBlogPost[];
}

const Announcement = ({ posts }: Props) => {
  const theme = useTheme();

  const carouselRef = useRef<Carousel | null>(null);

  const slidesCount = posts.length;

  const carouselSettings = {
    arrows: false,
    dots: true,
    slidesToShow: Math.min(3, slidesCount),
    slidesToScroll: 1,
    infinite: slidesCount > 3,
    rtl: theme.direction === 'rtl',
    ...CarouselDots(),
    responsive: [
      {
        breakpoint: theme.breakpoints.values.md,
        settings: {
          slidesToShow: Math.min(2, slidesCount),
        },
      },
      {
        breakpoint: theme.breakpoints.values.sm,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const handlePrev = () => {
    carouselRef.current?.slickPrev();
  };

  const handleNext = () => {
    carouselRef.current?.slickNext();
  };
  return (
    <Grid container alignItems="center" justifyContent="space-between">
      <Grid item xs={12} sm={1}>
        <Button
          onClick={handlePrev}
          variant="soft"
          sx={{ bgcolor: '#fff', display: { xs: 'none', md: 'block' } }}
          children={<ChevronLeft fontSize="large" />}
        />
      </Grid>

      <Grid item xs={12} md={10}>
        <Carousel ref={carouselRef} {...carouselSettings}>
          {posts.map((item) => (
            <Box p={1} key={item.id}>
              <BlogPostCard post={item} />
            </Box>
          ))}
        </Carousel>
      </Grid>

      <Grid item xs={12} sm={1}>
        <Button
          onClick={handleNext}
          variant="soft"
          sx={{ bgcolor: '#fff', display: { xs: 'none', md: 'block' }, ml: 'auto' }}
          children={<ChevronRight fontSize="large" />}
        />
      </Grid>
      {/* <CarouselArrows onNext={handleNext} onPrevious={handlePrev} /> */}
    </Grid>
  );
};

export default Announcement;
