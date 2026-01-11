import React, { useState, useRef } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
  StyleSheet,
} from "react-native";
import { QuoteOpen, QuoteClose } from "./SvgIcons";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH = SCREEN_WIDTH - 80; // Show partial cards on sides
const CARD_MARGIN = 8;

const colors = {
  peach: "#FFDAB9",
  pink: "#FFB6C1",
  blue: "#A9B4E5",
  orange: "#D2691E",
  white: "#FFFFFF",
  textBrown: "#8B4513",
};

interface Testimonial {
  text: string;
  author: string;
  bgColor: string;
  textColor: string;
}

const testimonials: Testimonial[] = [
  {
    text: "Zero booking errors; our efficiency soared by 40%.",
    author: "Hastinapur Hostel, U.K",
    bgColor: colors.peach,
    textColor: colors.textBrown,
  },
  {
    text: "Amazing experience! Customer support is top-notch.",
    author: "Mumbai Resort, India",
    bgColor: colors.pink,
    textColor: "#8B0000",
  },
  {
    text: "Best booking platform we've ever used!",
    author: "Delhi Hotels, India",
    bgColor: colors.blue,
    textColor: "#191970",
  },
];

export const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (CARD_WIDTH + CARD_MARGIN * 2));
    if (index !== currentIndex && index >= 0 && index < testimonials.length) {
      setCurrentIndex(index);
    }
  };

  const scrollToIndex = (index: number) => {
    const offset = index * (CARD_WIDTH + CARD_MARGIN * 2);
    scrollViewRef.current?.scrollTo({
      x: offset,
      animated: true,
    });
    setCurrentIndex(index);
  };

  // Calculate initial offset to center first card
  const initialOffset = (SCREEN_WIDTH - CARD_WIDTH) / 2 - CARD_MARGIN;

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + CARD_MARGIN * 2}
        snapToAlignment="center"
        style={{ overflow: "visible" }}
        contentContainerStyle={{
          paddingHorizontal: initialOffset,
          overflow: "visible",
        }}
      >
        {testimonials.map((testimonial, index) => (
          <View
            key={index}
            style={[
              styles.card,
              {
                width: CARD_WIDTH,
                backgroundColor: testimonial.bgColor,
                marginHorizontal: CARD_MARGIN,
              },
            ]}
          >
            {/* Opening Quote */}
            <View style={styles.quoteOpen}>
              <QuoteOpen width={46} height={34} color={testimonial.textColor} />
            </View>

            {/* Testimonial Text */}
            <Text style={[styles.testimonialText, { color: testimonial.textColor }]}>
              {testimonial.text}
            </Text>

            {/* Author */}
            <Text style={[styles.authorText, { color: testimonial.textColor }]}>
              - {testimonial.author}
            </Text>

            {/* Closing Quote */}
            <View style={styles.quoteClose}>
              <QuoteClose width={46} height={34} color={testimonial.textColor} />
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Carousel Indicators */}
      <View style={styles.indicators}>
        {testimonials.map((_, index) => (
          <Pressable
            key={index}
            onPress={() => scrollToIndex(index)}
            style={[
              styles.indicator,
              {
                backgroundColor: index === 1 ? colors.orange : colors.white,
                borderColor:
                  index === 0 ? colors.pink : index === 1 ? colors.orange : colors.blue,
                opacity: currentIndex === index ? 1 : 0.5,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
    overflow: "visible",
    paddingVertical: 24, // Extra padding for quotes outside card
  },
  card: {
    borderRadius: 12,
    paddingVertical: 28,
    paddingHorizontal: 24,
    position: "relative",
    minHeight: 140,
    overflow: "visible",
  },
  quoteOpen: {
    position: "absolute",
    top: -20,
    left: 16,
  },
  testimonialText: {
    fontSize: 15,
    lineHeight: 24,
    marginTop: 36,
    marginBottom: 12,
  },
  authorText: {
    fontSize: 14,
    textAlign: "right",
    marginBottom: 28,
  },
  quoteClose: {
    position: "absolute",
    bottom: -20,
    right: 16,
  },
  indicators: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginTop: 20,
  },
  indicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
});
