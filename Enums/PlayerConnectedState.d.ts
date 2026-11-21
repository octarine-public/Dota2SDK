// AUTO-GENERATED - do not edit.
/**
 * A player's connection as the player's own entity gives it (`Player.Connected`);
 * `PlayerNeverConnected` until the server sends one.
 */
declare const enum PlayerConnectedState {
	PlayerNeverConnected = -1,
	PlayerConnected = 0,
	PlayerConnecting = 1,
	PlayerReconnecting = 2,
	PlayerDisconnecting = 3,
	PlayerDisconnected = 4,
	PlayerReserved = 5
}
