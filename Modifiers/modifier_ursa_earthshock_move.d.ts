// AUTO-GENERATED - do not edit.
/** Earthshock's hop on Ursa: the slam comes as it ends, round where he lands. */
declare class modifier_ursa_earthshock_move extends Modifier {
	/**
	 * Earthshock's hop: Ursa leaps the way he faces, `hop_distance` over `hop_duration`, a step
	 * every tick from the one after it came to the first at or after its end, set down where he
	 * can stand (`PathfinderSDK.Standable`).
	 */
	public CreateMotion(): Nullable<Motion>
	/** The slam on `victim` within the ability's radius of where the hop sets Ursa down. */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
