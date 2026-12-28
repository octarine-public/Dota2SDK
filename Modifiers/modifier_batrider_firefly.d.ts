// AUTO-GENERATED - do not edit.
/**
 * Firefly on Batrider: he flies faster as it lasts and lays a trail of fire, a point of it each time
 * he is half its `radius` from the last. All of the trail burns until the flight ends: each
 * `tick_interval` an enemy within the radius of any point of it takes one tick, Sticky Napalm's
 * damage on top. The server looks whether a tick is due every 0.1 s, so it lands a server tick to
 * four past its due, all of a flight's alike (`GatedTicks`). Only the way he was seen to fly is known.
 */
declare class modifier_batrider_firefly extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	public PostDataUpdate(): void
	public get IsPurgable(): boolean
}
