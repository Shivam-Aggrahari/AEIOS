import { useEffect } from "react"

import {
  HubConnectionState,
} from "@microsoft/signalr"

import { telemetryConnection } from "@/api/signalr"

export function useTelemetryStream() {
  useEffect(() => {

    async function connect() {
      if (
        telemetryConnection.state ===
        HubConnectionState.Disconnected
      ) {
        try {
          await telemetryConnection.start()

          console.log(
            "Connected to telemetry stream"
          )
        }
        catch (error) {
          console.error(error)
        }
      }
    }

    connect()

    telemetryConnection.off(
      "ReceiveTelemetry"
    )

    telemetryConnection.on(
      "ReceiveTelemetry",
      (metrics) => {
        console.log(
          "Realtime telemetry:",
          metrics
        )
      }
    )

    return () => {
      telemetryConnection.off(
        "ReceiveTelemetry"
      )
    }

  }, [])
}