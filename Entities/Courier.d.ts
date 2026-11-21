// AUTO-GENERATED - do not edit.
/** A courier, the unit that carries items to its player's hero. Its `IsCourier` is true. */
declare class Courier extends Unit {
	public readonly Index: number
	/** Whether the server marks the courier as flying. */
	public readonly IsFlying: boolean
	/** When the courier respawns after it dies, as the server sends it. */
	public readonly RespawnTime: number
	/**
	 * What the courier is doing: idle, at base, moving, delivering items, returning to base, dead,
	 * going to the secret shop or at it. `COURIER_STATE_INIT` until the server sends one.
	 */
	public readonly State: CourierState
	/**
	 * The entity the server ties to the courier's {@link State}, taken as a hero; `undefined` when
	 * there is none or this client has no such entity.
	 */
	public get StateHero(): Nullable<Hero>
	/**
	 * Always false: the courier is left out when an order given with Ctrl held goes to every unit
	 * the local player controls (`dota_player_multipler_orders`).
	 */
	public get ShouldUnifyOrders(): boolean
}
