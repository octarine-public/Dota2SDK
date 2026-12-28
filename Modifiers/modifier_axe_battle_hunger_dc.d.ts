// AUTO-GENERATED - do not edit.
/**
 * The Dark Carnival's Battle Hunger on an allied unit: it heals while it lasts, and by what the
 * unit deals.
 */
declare class modifier_axe_battle_hunger_dc extends StatModifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** `heal_per_second`, beyond its parent's regeneration. */
	public get HealPerSecond(): number
}
