using Microsoft.AspNetCore.Mvc;

namespace AEIOS.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new
        {
            status = "healthy",
            service = "AEIOS API",
            uptime = DateTime.UtcNow,
            environment = "Development"
        });
    }
}