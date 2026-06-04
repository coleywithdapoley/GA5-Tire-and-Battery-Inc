//
//  BookingIntroSection.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct BookingIntroSection: View {
    let intro: String
    let detail: String

    var body: some View {
        SectionHeader(title: intro, subtitle: detail)
            .listRowInsets(EdgeInsets())
            .listRowBackground(Color.clear)
    }
}

#Preview {
    List {
        BookingIntroSection(
            intro: "Request Service",
            detail: "Tell us what you need and we will follow up to confirm your visit."
        )
    }
}
