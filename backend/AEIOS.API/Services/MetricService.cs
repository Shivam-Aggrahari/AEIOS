using AEIOS.API.DTOs;
using AEIOS.API.Models;
using AEIOS.API.Repositories;

using Microsoft.Extensions.Caching.Distributed;

using Newtonsoft.Json;

namespace AEIOS.API.Services;

public class MetricService
{
    private readonly MetricRepository _repository;

    private readonly IDistributedCache _cache;

    private const string CACHE_KEY =
        "aeios_metrics";

    public MetricService(
        MetricRepository repository,
        IDistributedCache cache
    )
    {
        _repository = repository;
        _cache = cache;
    }

    public async Task<List<AgentMetric>> GetMetricsAsync()
    {
        var cached =
            await _cache.GetStringAsync(CACHE_KEY);

        if (!string.IsNullOrEmpty(cached))
        {
            return JsonConvert.DeserializeObject<
                List<AgentMetric>
            >(cached)!;
        }

        var metrics =
            await _repository.GetMetricsAsync();

        var serialized =
            JsonConvert.SerializeObject(metrics);

        await _cache.SetStringAsync(
            CACHE_KEY,
            serialized,
            new DistributedCacheEntryOptions
            {
                AbsoluteExpirationRelativeToNow =
                    TimeSpan.FromSeconds(20)
            });

        return metrics;
    }

    public async Task CreateMetricAsync(
        AgentMetricDto dto
    )
    {
        var metric = new AgentMetric
        {
            Id = Guid.NewGuid(),

            AgentName = dto.AgentName,

            CpuUsage = dto.CpuUsage,

            MemoryUsage = dto.MemoryUsage,

            QueueDepth = dto.QueueDepth,

            Timestamp = DateTime.UtcNow
        };

        await _repository.AddMetricAsync(metric);

        await _cache.RemoveAsync(CACHE_KEY);
    }
}