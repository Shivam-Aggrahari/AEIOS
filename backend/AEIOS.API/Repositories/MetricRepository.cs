using AEIOS.API.Data;
using AEIOS.API.Models;

using Microsoft.EntityFrameworkCore;

namespace AEIOS.API.Repositories;

public class MetricRepository
{
    private readonly ApplicationDbContext _context;

    public MetricRepository(
        ApplicationDbContext context
    )
    {
        _context = context;
    }

    public async Task<List<AgentMetric>> GetMetricsAsync()
    {
        return await _context.AgentMetrics
            .OrderByDescending(x => x.Timestamp)
            .Take(20)
            .ToListAsync();
    }

    public async Task AddMetricAsync(
        AgentMetric metric
    )
    {
        _context.AgentMetrics.Add(metric);

        await _context.SaveChangesAsync();
    }
}