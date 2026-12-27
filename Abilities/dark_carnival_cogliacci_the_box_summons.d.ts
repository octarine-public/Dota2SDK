// AUTO-GENERATED - do not edit.
/**
 * Cogliacci's box summons: he stands in one place and sets out `max_box_count` boxes in pairs, one
 * pair each `box_interval`, for `chase_delay` after the last. He strikes nobody meanwhile. As he is
 * done, a box flies at each hero, landing on it `box_travel_time` later wherever it goes: only an
 * invulnerability then keeps the hero out of it. Inside, the hero can do nothing, nothing harms it,
 * and a clown has one of its items.
 */
declare class dark_carnival_cogliacci_the_box_summons extends Ability {
	public get LeavesCasterOpen(): boolean
	/** The game counts it from the boxes: its data gives no `AbilityChannelTime`. */
	public GetBaseChannelTimeForLevel(level: number): number
	public get AppliesUnitState(): bigint
	/** No box is sent at a hero immune to spells; one on its way takes it all the same. */
	public ReachesAt(target: Unit, time: number, pastBlock?: boolean): boolean
}
