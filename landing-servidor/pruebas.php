<?php
/**
 * Pruebas de lib.php que no necesitan base de datos ni config.php.
 *
 *     php landing-servidor/pruebas.php
 *
 * Termina con error si alguna falla. Las ejecuta la integración continua.
 */

declare(strict_types=1);

require __DIR__ . '/lib.php';

$fallos = 0;

function comprobar(string $caso, $obtenido, $esperado): void
{
    global $fallos;
    if ($obtenido !== $esperado) {
        $fallos++;
        fwrite(STDERR, "FALLA  $caso: " . var_export($obtenido, true) . ' en vez de ' . var_export($esperado, true) . "\n");
        return;
    }
    echo "ok     $caso\n";
}

// CE-03: en IPv6 cuenta el bloque /64, no la dirección entera
comprobar(
    'dos direcciones del mismo /64 cuentan igual',
    consona_prefijo_ip('2001:db8:1:2:aaaa::1'),
    consona_prefijo_ip('2001:db8:1:2:ffff:ffff:ffff:ffff')
);
comprobar('el /64 se escribe con su prefijo', consona_prefijo_ip('2001:db8:1:2:aaaa::1'), '2001:db8:1:2::/64');
comprobar(
    'dos /64 distintos cuentan aparte',
    consona_prefijo_ip('2001:db8:1:2::1') === consona_prefijo_ip('2001:db8:1:3::1'),
    false
);
comprobar('una IPv4 cuenta entera', consona_prefijo_ip('192.0.2.7'), '192.0.2.7');
comprobar('dos IPv4 distintas cuentan aparte', consona_prefijo_ip('192.0.2.7') === consona_prefijo_ip('192.0.2.8'), false);
comprobar('una IPv4 escrita como IPv6 cuenta como IPv4', consona_prefijo_ip('::ffff:192.0.2.7'), '192.0.2.7');
comprobar('un valor que no es una IP', consona_prefijo_ip('no-es-una-ip'), '');
comprobar('sin IP', consona_prefijo_ip(''), '');

if ($fallos > 0) {
    fwrite(STDERR, "$fallos prueba(s) fallan\n");
    exit(1);
}
echo "Todas las pruebas pasan\n";
