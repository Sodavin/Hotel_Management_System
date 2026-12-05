<?php

namespace App\Database;

use Illuminate\Database\Connectors\PostgresConnector;

class NeonPostgresConnector extends PostgresConnector
{
    /**
     * Create a DSN string from configuration, appending the Neon endpoint ID for runtimes without libpq SNI.
     *
     * @param  array<string, mixed>  $config
     */
    protected function getDsn(array $config): string
    {
        $dsn = parent::getDsn($config);

        $host = $config['host'] ?? '';
        if (
            is_string($host)
            && str_ends_with($host, '.neon.tech')
            && ! str_contains($dsn, 'options=')
        ) {
            $endpointId = explode('.', $host)[0];
            if ($endpointId !== '') {
                $dsn .= ";options='endpoint={$endpointId}'";
            }
        }

        return $dsn;
    }
}
