//
//  DesignSystemShowcase.swift
//  GA5 Tire and Battery Inc
//
//  Preview catalog for tokens and shared components (not shown in production tabs).
//

import SwiftUI

struct DesignSystemShowcase: View {
    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: Spacing.lg) {
                    SectionHeader(title: "Typography", subtitle: "App text styles")
                    Text("Large Title").appStyle(.largeTitle)
                    Text("Headline").appStyle(.headline)
                    Text("Body copy for descriptions.").appStyle(.body)
                    Text("Caption").appStyle(.caption)

                    SectionHeader(title: "Buttons")
                    PrimaryButton("Primary", systemImageName: "phone.fill") {}
                    SecondaryButton("Secondary", systemImageName: "map.fill") {}

                    SectionHeader(title: "Cards")
                    ServiceCard(service: SampleData.Services.tireInstall)
                    InfoRow(systemImageName: "clock.fill", title: "Hours", value: "Mon–Fri 8:00 AM – 6:00 PM")

                    SectionHeader(title: "Form helpers")
                    AppFieldLabel(text: "Email")
                    TextField("Email", text: .constant(""))
                        .appTextFieldStyle()
                }
                .padding(Spacing.md)
            }
            .appScreenBackground()
            .navigationTitle("Design System")
        }
    }
}

#Preview {
    DesignSystemShowcase()
}
