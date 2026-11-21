// AUTO-GENERATED - do not edit.
/**
 * Counterspell: a shell round Anti-Mage for `MaxDuration` that sends back every targeted spell
 * landing on him meanwhile, as a Lotus Orb does (`Unit.ReflectsAt`), and takes it, as a Lotus Orb
 * does not (`BlocksTargetedSpells`, `Unit.AbsorbsAt`); with the Shard each one sent back brings an
 * illusion of his by its caster.
 */
declare class antimage_counterspell extends Ability {
	public get BlocksTargetedSpells(): boolean
	public get ReflectsTargetedSpells(): boolean
	/**
	 * Whether its shell, standing as `threat` lands, sends it back: an enemy's spell bound to a
	 * unit (`Threat.Bound`) that a Lotus Orb sends back too (`TriggersSpellBlock`), homing on its
	 * owner or still in its cast point. For one in its cast point, the threat's `ImpactTime` on him
	 * tells whether it is at him.
	 * @example
	 * const back = antimage.Threats.some(threat => counterspell.SendsBack(threat))
	 */
	public SendsBack(threat: Threat): boolean
}
