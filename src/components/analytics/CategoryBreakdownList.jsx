import { Box, LinearProgress, Paper, Stack, Typography } from '@mui/material';
import { formatCurrency } from '../../utils/formatters.js';

export default function CategoryBreakdownList({
  categories,
  title = 'Top spending categories',
}) {
  return (
    <Paper
      component="section"
      elevation={0}
      aria-labelledby="category-breakdown-title"
      sx={{ height: '100%', p: { xs: 2.5, md: 3 } }}
    >
      <Stack spacing={2.5}>
        <Typography component="h2" id="category-breakdown-title" variant="h6">
          {title}
        </Typography>
        {categories.length === 0 ? (
          <Typography color="text.secondary">
            No expense transactions yet.
          </Typography>
        ) : (
          categories.map((category) => (
            <Stack key={category.id} spacing={1}>
              <Stack
                direction="row"
                spacing={2}
                sx={{
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <Box
                    aria-hidden="true"
                    sx={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      flexShrink: 0,
                      bgcolor: category.color,
                    }}
                  />
                  <Typography variant="body2" fontWeight={600}>
                    {category.name}
                  </Typography>
                </Stack>
                <Typography
                  variant="body2"
                  fontWeight={700}
                  sx={{
                    fontVariantNumeric: 'tabular-nums',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {formatCurrency(category.total)}
                </Typography>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={category.percentage}
                aria-label={`${category.name}: ${category.percentage}% of expenses`}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  bgcolor: 'action.hover',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 4,
                    bgcolor: category.color,
                  },
                }}
              />
              <Typography variant="caption" color="text.secondary">
                {category.percentage}% of total spending
              </Typography>
            </Stack>
          ))
        )}
      </Stack>
    </Paper>
  );
}
