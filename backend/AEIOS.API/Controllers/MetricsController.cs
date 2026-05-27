using AEIOS.API.DTOs;
using AEIOS.API.Services;

using Microsoft.AspNetCore.Mvc;

namespace AEIOS.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MetricsController : ControllerBase
{
    private readonly MetricService _service;

    public MetricsController(MetricService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var metrics =
            await _service.GetMetricsAsync();

        return Ok(metrics);
    }

    [HttpPost]
    public async Task<IActionResult> Create(
        AgentMetricDto dto
    )
    {
        await _service.CreateMetricAsync(dto);

        return Ok(new
        {
            status = "metric stored"
        });
    }
}