import * as signalR from "@microsoft/signalr"

export const telemetryConnection =
  new signalR.HubConnectionBuilder()
    .withUrl(
      "http://localhost:8080/hubs/telemetry"
    )
    .withAutomaticReconnect()
    .build()