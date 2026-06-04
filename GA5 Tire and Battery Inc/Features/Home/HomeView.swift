//
//  HomeView.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct HomeView: View {
    @StateObject private var viewModel: HomeViewModel
    @EnvironmentObject private var tabRouter: AppTabRouter

    @MainActor
    init(viewModel: HomeViewModel? = nil) {
        _viewModel = StateObject(wrappedValue: viewModel ?? HomeViewModel())
    }

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: Spacing.lg) {
                    HomeHeroSection(
                        businessName: viewModel.businessName,
                        tagline: viewModel.tagline
                    )

                    QuickActionsSection(
                        onCall: viewModel.callShop,
                        onRequestService: { tabRouter.openRequestService() },
                        onDirections: viewModel.getDirections
                    )

                    VStack(alignment: .leading, spacing: Spacing.md) {
                        SectionHeader(
                            title: AppCopy.popularServices,
                            subtitle: viewModel.popularServicesSubtitle
                        )
                        ForEach(viewModel.featuredServices) { service in
                            ServiceCard(service: service)
                        }
                    }

                    InfoRow(
                        systemImageName: "clock.fill",
                        title: "Today",
                        value: viewModel.todayHoursStatus
                    )

                    InfoRow(
                        systemImageName: "phone.fill",
                        title: "Phone",
                        value: viewModel.phoneDisplay,
                        action: viewModel.callShop
                    )
                }
                .padding(Spacing.spacingMD)
            }
            .appScreenBackground()
            .navigationTitle("Home")
            .navigationBarTitleDisplayMode(.inline)
            .alert(
                AppCopy.alertUnableToComplete,
                isPresented: Binding(
                    get: { viewModel.alertMessage != nil },
                    set: { if !$0 { viewModel.alertMessage = nil } }
                )
            ) {
                Button(AppCopy.alertOK, role: .cancel) { viewModel.alertMessage = nil }
            } message: {
                Text(viewModel.alertMessage ?? "")
            }
        }
    }
}

#Preview {
    HomeView(viewModel: .preview)
        .previewAppShell()
}
