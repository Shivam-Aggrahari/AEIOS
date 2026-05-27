using AEIOS.API.Data;
using AEIOS.API.Models;

using Microsoft.AspNetCore.SignalR;

namespace AEIOS.API.Infrastructure;

public class TelemetryWorker : BackgroundService
{
    private readonly IServiceScopeFactory _scopeFactory;

    private readonly IHubContext<TelemetryHub> _hub;

    private readonly Random _random = new();

    private readonly string[] _agents =
    [
        "Research Agent",
        "Trust Agent",
        "Workflow Agent",
        "Retrieval Agent"
    ];

    public TelemetryWorker(
        IServiceScopeFactory scopeFactory,
        IHubContext<TelemetryHub> hub
    )
    {
        _scopeFactory = scopeFactory;
        _hub = hub;
    }

    protected override async Task ExecuteAsync(
        CancellationToken stoppingToken
    )
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            using var scope =
                _scopeFactory.CreateScope();

            var db =
                scope.ServiceProvider
                    .GetRequiredService<ApplicationDbContext>();

            var generatedMetrics =
                new List<AgentMetric>();

            foreach (var agent in _agents)
            {
                var metric = new AgentMetric
                {
                    Id = Guid.NewGuid(),

                    AgentName = agent,

                    CpuUsage = _random.Next(40, 95),

                    MemoryUsage = _random.Next(30, 90),

                    QueueDepth = _random.Next(1, 40),

                    Timestamp = DateTime.UtcNow
                };

                generatedMetrics.Add(metric);

                db.AgentMetrics.Add(metric);
            }

            await db.SaveChangesAsync(stoppingToken);

            /* Push realtime updates */

            await _hub.Clients.All.SendAsync(
                "ReceiveTelemetry",
                generatedMetrics,
                cancellationToken: stoppingToken
            );

            await Task.Delay(
                5000,
                stoppingToken
            );
        }
    }
}