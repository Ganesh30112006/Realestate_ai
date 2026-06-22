import { Box, Chip, Container, Grid, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material'
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded'
import AttachMoneyRoundedIcon from '@mui/icons-material/AttachMoneyRounded'
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import HealthScoreGauge from '../components/HealthScoreGauge'
import FraudRiskMeter from '../components/FraudRiskMeter'
import GrowthChart from '../components/GrowthChart'
import AIRecommendation from '../components/AIRecommendation'
import DashboardCards from '../components/DashboardCards'
import { dashboardMetrics, priceTrendData, roiForecastData, appreciationForecastData, dashboardRecommendation } from '../data/charts'
import { recentAnalyses } from '../data/properties'
import { authStorage } from '../services/auth'

const metricIcons = [
  <ShieldRoundedIcon key="health" />,
  <AttachMoneyRoundedIcon key="value" />,
  <WarningAmberRoundedIcon key="fraud" />,
  <TrendingUpRoundedIcon key="growth" />,
]

const dashboardCards = dashboardMetrics.map((metric, index) => ({
  ...metric,
  icon: metricIcons[index],
}))

export default function Dashboard() {
  const currentUser = authStorage.getUser()

  return (
    <Box>
      <Container maxWidth="xl">
        <Stack spacing={4}>
          <Box>
            <Typography variant="overline" color="success.main" sx={{ letterSpacing: 3, fontWeight: 700 }}>
              {currentUser ? `Welcome back, ${currentUser.name}` : 'Analytics dashboard'}
            </Typography>
            <Typography variant="h2" sx={{ mt: 1 }}>
              Premium portfolio intelligence for property teams and investors
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1, maxWidth: 720 }}>
              {currentUser
                ? `Your signed-in workspace is active. Continue with diligence, value discovery, and portfolio monitoring from here.`
                : 'Sign in to personalize the dashboard and keep your analysis workspace ready across sessions.'}
            </Typography>
          </Box>

          <DashboardCards metrics={dashboardCards} />

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, lg: 6 }}>
              <GrowthChart
                title="Property Price Trend"
                subtitle="How the model views the asset versus the local benchmark over the last six months."
                data={priceTrendData}
                xKey="month"
                series={[
                  { dataKey: 'market', name: 'Market value', color: '#0F172A' },
                  { dataKey: 'benchmark', name: 'Neighborhood average', color: '#10B981' },
                ]}
              />
            </Grid>
            <Grid size={{ xs: 12, lg: 6 }}>
              <GrowthChart
                title="ROI Forecast"
                subtitle="Scenario planning for conservative, balanced, and aggressive hold periods."
                data={roiForecastData}
                xKey="quarter"
                series={[
                  { dataKey: 'conservative', name: 'Conservative', color: '#94A3B8' },
                  { dataKey: 'balanced', name: 'Balanced', color: '#0F172A' },
                  { dataKey: 'aggressive', name: 'Aggressive', color: '#10B981' },
                ]}
              />
            </Grid>
            <Grid size={{ xs: 12, lg: 6 }}>
              <GrowthChart
                title="Appreciation Forecast"
                subtitle="Projected asset appreciation compared with the broader market index."
                data={appreciationForecastData}
                xKey="year"
                series={[
                  { dataKey: 'projected', name: 'Projected value', color: '#0F172A' },
                  { dataKey: 'market', name: 'Market index', color: '#10B981' },
                ]}
              />
            </Grid>
            <Grid size={{ xs: 12, lg: 6 }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <HealthScoreGauge score={92} />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <FraudRiskMeter risk={14} />
                </Grid>
              </Grid>
            </Grid>
            <Grid size={{ xs: 12, lg: 6 }}>
              <AIRecommendation recommendation={dashboardRecommendation} />
            </Grid>
            <Grid size={{ xs: 12, lg: 6 }}>
              <Paper sx={{ p: 3, height: '100%' }}>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="h6">Recent Analyses</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Recent property reviews with health, fraud, and outcome signals.
                    </Typography>
                  </Box>

                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Property</TableCell>
                        <TableCell>Health</TableCell>
                        <TableCell>Risk</TableCell>
                        <TableCell>Outcome</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentAnalyses.map((analysis) => (
                        <TableRow key={`${analysis.property}-${analysis.date}`}>
                          <TableCell>
                            <Stack spacing={0.25}>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {analysis.property}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {analysis.location} · {analysis.date}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>{analysis.healthScore}/100</TableCell>
                          <TableCell>
                            <Chip label={analysis.fraudRisk} size="small" variant="outlined" />
                          </TableCell>
                          <TableCell>
                            <Chip label={analysis.outcome} size="small" color="success" variant="outlined" />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        </Stack>
      </Container>
    </Box>
  )
}
