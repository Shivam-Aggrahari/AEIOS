using OpenTelemetry;
using OpenTelemetry.Trace;
using OpenTelemetry.Resources;
using AEIOS.API.Data;
using AEIOS.API.Infrastructure;
using AEIOS.API.Repositories;
using AEIOS.API.Services;


using Microsoft.EntityFrameworkCore;

using Prometheus;

using Serilog;

var builder = WebApplication.CreateBuilder(args);

/* Logging */

builder.Host.UseSerilog((context, configuration) =>
{
    configuration.WriteTo.Console();
});

/* Controllers */

builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen();

/* CORS */

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend",
        policy =>
        {
            policy
                .AllowAnyHeader()
                .AllowAnyMethod()
                .AllowAnyOrigin();
        });
});

/* PostgreSQL */

builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("Postgres")
    );
});

/* Health Checks */

builder.Services.AddHealthChecks()
    .AddNpgSql(
        builder.Configuration.GetConnectionString("Postgres")!
    )
    .AddRedis(
        builder.Configuration.GetConnectionString("Redis")!
    );

/* Redis */

builder.Services.AddStackExchangeRedisCache(options =>
{
    options.Configuration =
        builder.Configuration.GetConnectionString("Redis");
});

/* SignalR */

builder.Services.AddSignalR();
builder.Services.AddOpenTelemetry()
    .WithTracing(tracing =>
    {
        tracing
            .SetResourceBuilder(
                ResourceBuilder.CreateDefault()
                    .AddService("AEIOS.API")
            )

            .AddAspNetCoreInstrumentation()

            .AddHttpClientInstrumentation()

            .AddOtlpExporter(options =>
            {
                options.Endpoint =
                    new Uri("http://jaeger:4317");

                options.Protocol =
                    OpenTelemetry.Exporter.OtlpExportProtocol.Grpc;
            });
    });
/* Repositories */

builder.Services.AddScoped<MetricRepository>();

/* Services */

builder.Services.AddScoped<MetricService>();

builder.Services.AddHostedService<TelemetryWorker>();

var app = builder.Build();

/* Swagger */

app.UseSwagger();

app.UseSwaggerUI();

/* Middleware Pipeline */

app.UseCors("AllowFrontend");

app.UseRouting();

/* THIS WAS THE MISSING PIECE */

app.UseHttpMetrics();

app.UseHttpsRedirection();

app.UseAuthorization();

/* Endpoints */

app.MapControllers();

app.MapHealthChecks("/health");

app.MapMetrics();

app.MapHub<TelemetryHub>(
    "/hubs/telemetry"
);

app.MapGet(
    "/",
    () => "AEIOS API Operational"
);

/* Auto Migrations */

using (var scope = app.Services.CreateScope())
{
    var db =
        scope.ServiceProvider
            .GetRequiredService<ApplicationDbContext>();

    db.Database.Migrate();
}

/* Run */

app.Run("http://0.0.0.0:8080");