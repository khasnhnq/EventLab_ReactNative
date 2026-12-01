import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

const EventTag = ({ emoji, title, subtitle, accent, style }) => (
  <View style={[styles.eventTag, style]}>
    <View style={[styles.eventTagIcon, { backgroundColor: accent }]}>
      <Text style={styles.eventEmoji}>{emoji}</Text>
    </View>
    <View style={styles.eventTagCopy}>
      <Text numberOfLines={1} style={styles.eventTagTitle}>{title}</Text>
      <Text numberOfLines={1} style={styles.eventTagSubtitle}>{subtitle}</Text>
    </View>
  </View>
);

const CategoryChip = ({ label, emoji, tint }) => (
  <View style={styles.categoryChip}>
    <Text style={[styles.categoryEmoji, { color: tint }]}>{emoji}</Text>
    <Text style={styles.categoryLabel}>{label}</Text>
  </View>
);

export default function EventMapIllustration({ page = 0, width = 282, height = 355 }) {
  const pageEvent = page === 1
    ? { emoji: '🎸', title: 'Live music tonight', subtitle: '8:00 PM · Downtown' }
    : page === 2
      ? { emoji: '🎨', title: 'Creative art market', subtitle: 'Tomorrow · 10:30 AM' }
      : { emoji: '🎵', title: 'Music concert', subtitle: 'Today · 9:30 PM' };

  return (
    <View style={[styles.phone, { width, height }]}>
      <View style={styles.screen}>
        <View style={styles.statusBar}>
          <Text style={styles.statusTime}>9:41</Text>
          <View style={styles.statusRight}>
            <Text style={styles.statusSymbols}>▮▮▮  ◔  ▰</Text>
          </View>
        </View>

        <View style={styles.searchBar}>
          <Text style={styles.searchGlyph}>⌕</Text>
          <Text numberOfLines={1} style={styles.searchText}>Search event, location, etc.</Text>
          <View style={styles.searchFilter}><Text style={styles.searchFilterGlyph}>⌁</Text></View>
        </View>

        <View style={styles.categoryRow}>
          <CategoryChip label="Sports" emoji="✦" tint="#E87566" />
          <CategoryChip label="Music" emoji="♫" tint="#7D6CF2" />
          <CategoryChip label="Food" emoji="×" tint="#45BE8E" />
        </View>

        <View style={styles.mapCanvas}>
          {/* Stylized street grid, made with native Views so no image assets are required. */}
          <View style={[styles.road, styles.roadOne]} />
          <View style={[styles.road, styles.roadTwo]} />
          <View style={[styles.road, styles.roadThree]} />
          <View style={[styles.road, styles.roadFour]} />
          <View style={[styles.road, styles.roadFive]} />
          <View style={[styles.park, styles.parkOne]} />
          <View style={[styles.park, styles.parkTwo]} />
          <View style={styles.mapLabelNorth}><Text style={styles.mapStreetText}>NORTH EAST</Text><Text style={styles.mapStreetText}>BELLEVUE</Text></View>
          <Text style={[styles.smallStreet, { top: '43%', left: '5%', transform: [{ rotate: '-27deg' }] }]}>Northeast Rd</Text>
          <Text style={[styles.smallStreet, { top: '69%', left: '38%', transform: [{ rotate: '17deg' }] }]}>NE 8th St</Text>

          <EventTag
            emoji={pageEvent.emoji}
            title={pageEvent.title}
            subtitle={pageEvent.subtitle}
            accent={colors.music}
            style={styles.tagMusic}
          />
          <EventTag
            emoji="⚽"
            title="Football match"
            subtitle="Today · 7:00 PM"
            accent={colors.art}
            style={styles.tagFootball}
          />
          <EventTag
            emoji="🎨"
            title="Art show"
            subtitle="Sat · 11:00 AM"
            accent="#64B8E7"
            style={styles.tagArt}
          />

          <View style={[styles.mapPin, styles.pinGreen]}><Text style={styles.pinEmoji}>×</Text></View>
          <View style={[styles.mapPin, styles.pinPurple]}><Text style={styles.pinEmoji}>♫</Text></View>
          <View style={[styles.mapPin, styles.pinBlue]}><Text style={styles.pinEmoji}>✦</Text></View>
          <View style={styles.locateButton}><Text style={styles.locateGlyph}>◎</Text></View>

          <View style={styles.miniEventPreview}>
            <View style={styles.miniPoster}><Text style={styles.miniPosterEmoji}>🌸</Text></View>
            <View style={styles.miniEventCopy}>
              <Text style={styles.miniEventEyebrow}>THIS WEEKEND · 2:00 PM</Text>
              <Text numberOfLines={2} style={styles.miniEventTitle}>Jo Malone London's Mother's Day Presents</Text>
            </View>
            <Text style={styles.miniHeart}>♡</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  phone: {
    borderRadius: 38,
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EBF4',
    borderWidth: 6,
    padding: 6,
    shadowColor: '#9A9DBB',
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  screen: {
    flex: 1,
    overflow: 'hidden',
    borderRadius: 28,
    backgroundColor: '#F7F8FC',
  },
  statusBar: {
    height: 20,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FBFBFE',
  },
  statusTime: { color: '#24243B', fontSize: 8, fontWeight: '700' },
  statusRight: { flexDirection: 'row', alignItems: 'center' },
  statusSymbols: { color: '#292940', fontSize: 8, fontWeight: '700' },
  searchBar: {
    height: 30,
    marginHorizontal: 11,
    marginTop: 5,
    paddingLeft: 8,
    paddingRight: 5,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EEF0F7',
  },
  searchGlyph: { fontSize: 18, lineHeight: 21, color: '#888BA1', marginRight: 5 },
  searchText: { flex: 1, color: '#A0A2B2', fontSize: 7.5 },
  searchFilter: {
    width: 17, height: 17, borderRadius: 9,
    alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary,
  },
  searchFilterGlyph: { color: '#FFFFFF', fontSize: 12, lineHeight: 14, fontWeight: '700' },
  categoryRow: {
    height: 34,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FBFBFE',
  },
  categoryChip: {
    height: 20,
    paddingHorizontal: 7,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    borderColor: '#EEF0F5',
    borderWidth: 1,
  },
  categoryEmoji: { fontSize: 9, fontWeight: '800', marginRight: 3 },
  categoryLabel: { color: '#5B5D72', fontSize: 7.5, fontWeight: '600' },
  mapCanvas: { flex: 1, overflow: 'hidden', backgroundColor: colors.mapBackground },
  road: { position: 'absolute', height: 9, backgroundColor: '#FFFFFF', borderRadius: 8, opacity: 0.92 },
  roadOne: { width: '130%', left: '-10%', top: '23%', transform: [{ rotate: '-30deg' }] },
  roadTwo: { width: '125%', left: '-8%', top: '46%', transform: [{ rotate: '19deg' }] },
  roadThree: { width: '125%', left: '-7%', top: '69%', transform: [{ rotate: '-16deg' }] },
  roadFour: { width: 9, height: '120%', left: '27%', top: '-8%', transform: [{ rotate: '20deg' }] },
  roadFive: { width: 8, height: '120%', left: '72%', top: '-7%', transform: [{ rotate: '-22deg' }] },
  park: { position: 'absolute', backgroundColor: '#E1EDE2', borderRadius: 10, opacity: 0.8 },
  parkOne: { width: 47, height: 50, top: '12%', right: '-6%', transform: [{ rotate: '23deg' }] },
  parkTwo: { width: 60, height: 38, bottom: '23%', left: '-9%', transform: [{ rotate: '-17deg' }] },
  mapLabelNorth: { position: 'absolute', top: '57%', right: '16%', alignItems: 'center', opacity: 0.58 },
  mapStreetText: { fontSize: 6, color: '#8E9991', letterSpacing: 1, fontWeight: '700' },
  smallStreet: { position: 'absolute', color: '#9BA29D', fontSize: 6.5 },
  eventTag: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    width: 104,
    padding: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    shadowColor: '#7C7F9B',
    shadowOpacity: 0.13,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  eventTagIcon: { width: 20, height: 20, borderRadius: 6, alignItems: 'center', justifyContent: 'center', marginRight: 5 },
  eventEmoji: { fontSize: 11 },
  eventTagCopy: { flex: 1 },
  eventTagTitle: { color: '#35354B', fontSize: 7.2, fontWeight: '700' },
  eventTagSubtitle: { color: '#999BAD', fontSize: 6.1, marginTop: 2 },
  tagMusic: { left: '3%', top: '24%' },
  tagFootball: { right: '2%', top: '41%' },
  tagArt: { left: '26%', top: '57%' },
  mapPin: { position: 'absolute', width: 21, height: 21, borderRadius: 7, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFFFFF', shadowColor: '#7A7C8D', shadowOpacity: 0.12, shadowRadius: 4, elevation: 2 },
  pinGreen: { top: '70%', left: '70%', backgroundColor: '#58C99A' },
  pinPurple: { top: '52%', left: '12%', backgroundColor: '#7565E9' },
  pinBlue: { top: '32%', right: '9%', backgroundColor: '#67BDEB' },
  pinEmoji: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  locateButton: { position: 'absolute', right: 9, bottom: 60, width: 25, height: 25, borderRadius: 13, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', shadowColor: '#777A93', shadowOpacity: 0.15, shadowRadius: 5, elevation: 2 },
  locateGlyph: { color: colors.primary, fontSize: 19, lineHeight: 21 },
  miniEventPreview: {
    position: 'absolute', left: 8, right: 8, bottom: 7,
    minHeight: 47, backgroundColor: '#FFFFFF', borderRadius: 9,
    padding: 5, flexDirection: 'row', alignItems: 'center',
    shadowColor: '#8789A2', shadowOpacity: 0.13, shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 }, elevation: 3,
  },
  miniPoster: { width: 34, height: 36, borderRadius: 7, backgroundColor: '#F6D9D1', alignItems: 'center', justifyContent: 'center', marginRight: 6 },
  miniPosterEmoji: { fontSize: 20 },
  miniEventCopy: { flex: 1 },
  miniEventEyebrow: { color: colors.primary, fontSize: 5.5, fontWeight: '700', marginBottom: 3 },
  miniEventTitle: { color: '#323248', fontSize: 7.4, fontWeight: '700', lineHeight: 10 },
  miniHeart: { color: '#E47C82', fontSize: 17, alignSelf: 'flex-start', marginLeft: 2 },
});
